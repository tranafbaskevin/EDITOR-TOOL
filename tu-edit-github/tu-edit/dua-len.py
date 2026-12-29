"""Đưa thư mục site/ lên KV (chỉ file đã đổi) rồi triển khai Worker."""
import base64,hashlib,json,os,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
A=os.environ.get('CLOUDFLARE_ACCOUNT_ID') or sys.exit('Thiếu CLOUDFLARE_ACCOUNT_ID');API=f'https://api.cloudflare.com/client/v4/accounts/{A}/storage/kv/namespaces'
T=['-H','Authorization: Bearer '+os.environ.get('CLOUDFLARE_API_TOKEN','x')]
def cf(*a):
    o=json.loads(subprocess.run(['curl','-sS','-m','120',*T,*a],capture_output=True,text=True,check=True).stdout)
    if not o['success']: sys.exit(str(o['errors']))
    return o['result']
ns=[n['id'] for n in cf(API+'?per_page=100') if n['title']=='tu-edit-trang']
N=ns[0] if ns else cf(API,'-H','content-type: application/json','-d','{"title":"tu-edit-trang"}')['id']
have={k['name']:(k.get('metadata') or {}).get('h') for k in cf(f'{API}/{N}/keys?limit=1000')}
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'site');todo=[]
for d,_,fs in os.walk(R):
    for f in fs:
        p=os.path.join(d,f);k=os.path.relpath(p,R).replace(os.sep,'/');h=hashlib.sha256(open(p,'rb').read()).hexdigest()[:16]
        if f!='_headers' and have.get(k)!=h: todo.append((k,p,h))
def put(x):
    k,p,h=x;from_=k.replace('/','%2F').replace(' ','%20')
    cf('-X','PUT',f'{API}/{N}/values/{from_}','-F','value=@'+p,'--form-string','metadata='+json.dumps({'h':h}))
with ThreadPoolExecutor(6) as e:list(e.map(put,todo))
print('đã đưa lên',len(todo),'file; KV',N)
