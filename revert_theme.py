import os

replacements = {
    'bg-white/80': 'bg-[#0B1221]/90',
    'bg-slate-50': 'bg-[#0B1221]',
    'bg-white': 'bg-[#131F37]',
    'text-slate-900': 'text-white',
    'text-slate-500': 'text-[#94A3B8]',
    'text-slate-300': 'text-[#475569]',
    'border-slate-200': 'border-[#1E293B]',
    'hover:border-slate-400': 'hover:border-[#334155]',
    'text-[#12233a]': 'text-[#60A5FA]',
    'bg-[#12233a]': 'bg-[#60A5FA]',
    'border-[#12233a]': 'border-[#60A5FA]',
    'hover:text-slate-900': 'hover:text-white',
    'hover:bg-slate-100': 'hover:bg-[#1E293B]',
    'text-red-500': 'text-[#F87171]',
    'selection:text-white': 'selection:text-white',
}

def update_file(filepath, is_button=False, is_app=False, is_modal=False):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    for old, new in replacements.items():
        content = content.replace(old, new)
        
    if is_button:
        # Fix the primary button to be white with navy text
        content = content.replace('bg-[#60A5FA] text-white hover:bg-[#0d1a2c]', 'bg-white text-[#0B1221] hover:bg-slate-200')
        
    if is_app:
        # Fix the logo period color to match the white arrow
        content = content.replace('ROCKSCALE<span className="text-[#60A5FA]">.</span>', 'ROCKSCALE<span className="text-white">.</span>')
        # Revert selection color
        content = content.replace('selection:bg-[#60A5FA]', 'selection:bg-[#60A5FA]')

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

base_dir = r'e:\rockscale\rockscale\src'
update_file(os.path.join(base_dir, 'App.js'), is_app=True)
update_file(os.path.join(base_dir, 'components', 'LeadModal.js'), is_modal=True)
update_file(os.path.join(base_dir, 'components', 'ui', 'Button.js'), is_button=True)
