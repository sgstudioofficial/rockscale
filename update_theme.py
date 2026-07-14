import os

replacements = {
    'bg-[#0A0A0A]': 'bg-slate-50',
    'bg-[#141414]': 'bg-white',
    'text-white': 'text-slate-900',
    'text-[#A3A3A3]': 'text-slate-500',
    'text-[#555555]': 'text-slate-300',
    'border-[#2A2A2A]': 'border-slate-200',
    'border-white/10': 'border-slate-200',
    'hover:border-white/30': 'hover:border-slate-400',
    'text-[#0055FF]': 'text-[#12233a]',
    'bg-[#0055FF]': 'bg-[#12233a]',
    'border-[#0055FF]': 'border-[#12233a]',
    'bg-black/60': 'bg-white/80',
    'bg-black/75': 'bg-white/80',
    'hover:text-white': 'hover:text-slate-900',
    'hover:bg-[#141414]': 'hover:bg-slate-100',
    'text-[#FF5555]': 'text-red-500',
}

def update_file(filepath, is_button=False, is_app=False, is_modal=False):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    for old, new in replacements.items():
        content = content.replace(old, new)
        
    if is_button:
        content = content.replace('bg-[#12233a] text-slate-900 hover:bg-[#0044CC]', 'bg-[#12233a] text-white hover:bg-[#0d1a2c]')
    if is_app:
        content = content.replace('bg-[#25D366] text-slate-900', 'bg-[#25D366] text-white')
        content = content.replace('selection:text-slate-900', 'selection:text-white')
    if is_modal:
        content = content.replace('bg-[#25D366] text-slate-900', 'bg-[#25D366] text-white')
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

base_dir = r'e:\rockscale\rockscale\src'
update_file(os.path.join(base_dir, 'App.js'), is_app=True)
update_file(os.path.join(base_dir, 'components', 'LeadModal.js'), is_modal=True)
update_file(os.path.join(base_dir, 'components', 'ui', 'Button.js'), is_button=True)
