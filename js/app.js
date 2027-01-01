(()=>{
 const virtualGroup=[...document.querySelectorAll('.menu-group')].find(group=>group.querySelector('.menu-category')?.textContent.includes('Virtualization'));
 const dropdown=virtualGroup?.querySelector('.menu-dropdown');
 if(dropdown&&!dropdown.querySelector('a[href="#nutanix"]')){
  const link=document.createElement('a');
  link.href='#nutanix';
  link.textContent='Nutanix CE';
  dropdown.append(link);
 }
 const map=document.querySelector('#v-home .map');
 if(map&&!map.querySelector('a[href="#nutanix"]')){
  const card=document.createElement('a');
  card.href='#nutanix';
  card.dataset.t='nutanix';
  card.innerHTML='<i aria-hidden="true">◈</i><b>Nutanix CE</b><small>Build and operate a simulated learning cluster</small><small>10 missions · lab only</small><div class="bar"><u class="progress-empty"></u></div>';
  map.append(card);
 }
 if(map&&!map.querySelector('a[href="#lib-cert-itil"]')){
  const card=document.createElement('a');
  card.href='#lib-cert-itil';
  card.innerHTML='<i aria-hidden="true">🧭</i><span class="map-state">CERTIFICATION SPOTLIGHT</span><b>ITIL</b><small>Build service-management skills across incidents, change and continual improvement.</small><small>Open the ITIL Foundation study guide →</small>';
  const automation=map.querySelector('a[href="#ans"]');
  if(automation)automation.after(card);else map.append(card);
 }
 const menu=document.querySelector('#main-menu');
 const securityGroup=[...document.querySelectorAll('.menu-group')].find(group=>group.querySelector('.menu-category')?.textContent.includes('Security'));
 if(menu&&!menu.querySelector('.menu-group[data-course="lifecycle"]')){
  const group=document.createElement('div');
  group.className='menu-group';
  group.dataset.course='lifecycle';
  group.innerHTML='<button type="button" class="menu-category" aria-expanded="false">🛰️ Systems Management <span>⌄</span></button><div class="menu-dropdown"><a href="#lifecycle-satellite-architecture">Red Hat Satellite</a><a href="#lifecycle-mlm-architecture">SUSE Multi-Linux Manager</a></div>';
  menu.insertBefore(group,securityGroup||menu.querySelector('a[href="#library"]'));
 }
 if(map&&!map.querySelector('a[href="#lifecycle-satellite-architecture"]')){
  const card=document.createElement('a');
  card.href='#lifecycle-satellite-architecture';
  card.dataset.t='lifecycle';
  card.innerHTML='<i aria-hidden="true">🛰️</i><b>Linux Fleet Management</b><small>Satellite + SUSE Multi-Linux Manager</small><small>4 missions · design, repos and patching</small><div class="bar"><u class="progress-empty"></u></div>';
  map.append(card);
 }
 if(map){
  const cards=[...map.querySelectorAll('a[data-t]')];
  map.querySelectorAll('a').forEach(card=>{
   if(!card.querySelector('.map-state')){
    const state=document.createElement('span');
    state.className='map-state';
    state.textContent=card.dataset.t==='nutanix'?'SIMULATED LAB':card.dataset.t==='lifecycle'?'FLEET OPERATIONS':card.hash==='#library'?'KNOWLEDGE BASE':'LEARNING PATH';
    card.querySelector('i')?.after(state);
   }
   const bar=card.querySelector('.bar');
   if(bar&&!card.querySelector('.map-progress-copy')){
    const copy=document.createElement('span');
    copy.className='map-progress-copy';
    bar.after(copy);
   }
  });
  if(!map.previousElementSibling?.classList.contains('map-intro')){
   const courseCount=cards.length;
   const missionCount=cards.reduce((total,card)=>total+(parseInt(card.querySelectorAll('small')[1]?.textContent,10)||0),0);
   const library=map.querySelector('a[href="#library"]');
   const lessonCount=parseInt(library?.querySelector('small')?.textContent.match(/\d+/)?.[0]||'0',10);
   const intro=document.createElement('div');
   intro.className='map-intro';
   intro.innerHTML='<div class="map-intro-copy"><span class="map-kicker">ENGINEERING ACADEMY / MISSION CONTROL</span><h2>Build production-ready skills</h2><p>Hands-on learning paths for infrastructure, platform engineering and security. Your mission progress stays on this device.</p><span class="map-local"><i aria-hidden="true"></i> LOCAL PROGRESS · SAVED IN THIS BROWSER</span></div><div class="map-stats" aria-label="Learning catalogue overview"><div><b data-map-tracks></b><span>Learning tracks</span></div><div><b data-map-missions></b><span>Guided missions</span></div><div><b data-map-complete>0</b><span>Missions complete</span></div><div><b data-map-lessons></b><span>Reference lessons</span></div></div>';
   intro.querySelector('[data-map-tracks]').textContent=String(courseCount);
   intro.querySelector('[data-map-missions]').textContent=String(missionCount);
   intro.querySelector('[data-map-lessons]').textContent=String(lessonCount);
   map.before(intro);
  }
 }
  const vmHostsMarkup=interactive=>[1,2,3].map((n)=>'<'+(interactive?'button class="vm-host" type="button" data-vm-host="'+n+'" aria-pressed="false" aria-label="Select simulated ESXi host '+n+'"':'div class="vm-host"')+'><b>ESXi 0'+n+'</b><small>VMware ESXi host</small><div class="vm-host-role">vSwitch · port groups</div><small>Shared datastore access</small><div class="vm-guests">'+(n===1?'<span class="vm-guest" data-vm="web-01">web-01</span>':n===2?'<span class="vm-guest" data-vm="api-01">api-01</span>':'<span class="vm-guest" data-vm="db-01">db-01</span>')+'</div></'+(interactive?'button':'div')+'>').join('');
  const vmStackDiagramMarkup=()=>`<svg class="vm-stack-model" viewBox="0 0 960 460" aria-hidden="true" focusable="false">
   <defs>
    <linearGradient id="vm-stack-bg" x2="0" y2="1"><stop stop-color="#112c43"/><stop offset="1" stop-color="#090f20"/></linearGradient>
    <pattern id="vm-stack-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#a8d8ff" stroke-opacity=".08"/></pattern>
    <linearGradient id="vm-rack-front" x2="0" y2="1"><stop stop-color="#28627d"/><stop offset="1" stop-color="#11243a"/></linearGradient>
    <linearGradient id="vm-rack-side" x2="1" y2="1"><stop stop-color="#27819a"/><stop offset="1" stop-color="#16324d"/></linearGradient>
    <linearGradient id="vm-esxi-face" x2="0" y2="1"><stop stop-color="#6149c7"/><stop offset="1" stop-color="#312566"/></linearGradient>
    <linearGradient id="vm-guest-face" x2="0" y2="1"><stop stop-color="#174967"/><stop offset="1" stop-color="#12233f"/></linearGradient>
    <linearGradient id="vm-screen" x2="1" y2="1"><stop stop-color="#38d5ec"/><stop offset=".55" stop-color="#6076ff"/><stop offset="1" stop-color="#ac6bfa"/></linearGradient>
    <filter id="vm-stack-shadow" x="-.2" y="-.2" width="1.5" height="1.6"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#020713" flood-opacity=".7"/></filter>
   </defs>
   <rect width="960" height="460" rx="18" fill="url(#vm-stack-bg)"/>
   <rect width="960" height="460" rx="18" fill="url(#vm-stack-grid)"/>
   <ellipse cx="480" cy="145" rx="190" ry="70" fill="#36d9ef" opacity=".06"/>
   <g data-stack-part="Physical server" filter="url(#vm-stack-shadow)">
    <path d="M394 54 414 37H566L546 54Z" fill="#3987a0" stroke="#83e9f4" stroke-width="1.5"/>
    <path d="M546 54 566 37V132L546 148Z" fill="url(#vm-rack-side)" stroke="#62cddd" stroke-width="1.5"/>
    <rect x="394" y="54" width="152" height="94" rx="7" fill="url(#vm-rack-front)" stroke="#80e5f1" stroke-width="1.5"/>
    <rect x="406" y="65" width="128" height="20" rx="4" fill="#102238" stroke="#4c91aa"/>
    <rect x="406" y="90" width="128" height="20" rx="4" fill="#102238" stroke="#4c91aa"/>
    <rect x="406" y="115" width="128" height="20" rx="4" fill="#102238" stroke="#4c91aa"/>
    <path d="M417 72h46m-46 6h33M417 97h46m-46 6h33M417 122h46m-46 6h33" stroke="#56d9ed" stroke-width="2" stroke-linecap="round"/>
    <circle cx="515" cy="75" r="3" fill="#54efbe"/><circle cx="524" cy="75" r="3" fill="#62dfff"/>
    <circle cx="515" cy="100" r="3" fill="#54efbe"/><circle cx="524" cy="100" r="3" fill="#62dfff"/>
    <circle cx="515" cy="125" r="3" fill="#54efbe"/><circle cx="524" cy="125" r="3" fill="#62dfff"/>
   </g>
   <text x="480" y="169" text-anchor="middle" fill="#d9faff" font-family="system-ui,sans-serif" font-size="13" font-weight="800" letter-spacing="1.4">PHYSICAL SERVER · CPU · MEMORY · NETWORK</text>
   <path d="M480 178v21" fill="none" stroke="#4ee1d0" stroke-width="3" stroke-dasharray="5 5"/>
   <path d="m474 195 6 9 6-9" fill="#4ee1d0"/>
   <g data-stack-part="ESXi" filter="url(#vm-stack-shadow)">
    <path d="m322 216 19-15h298l-19 15Z" fill="#9380ed" stroke="#c0b4ff"/>
    <path d="m620 216 19-15v56l-19 15Z" fill="#49398f" stroke="#a795ff"/>
    <rect x="322" y="216" width="298" height="56" rx="9" fill="url(#vm-esxi-face)" stroke="#b8a6ff" stroke-width="1.5"/>
    <rect x="341" y="226" width="39" height="36" rx="7" fill="#201c50" stroke="#a997ff"/>
    <path d="m350 244 10-11 11 11-11 11Z" fill="none" stroke="#7cecff" stroke-width="2"/>
    <text x="397" y="243" fill="#fff" font-family="system-ui,sans-serif" font-size="20" font-weight="800">VMware ESXi</text>
    <text x="398" y="260" fill="#e0d9ff" font-family="system-ui,sans-serif" font-size="11" letter-spacing=".8">BARE-METAL HYPERVISOR</text>
   </g>
   <path d="M480 277v19M194 296h572M194 296v29M480 296v29M766 296v29" fill="none" stroke="#4ee1d0" stroke-width="2.5" stroke-dasharray="5 5"/>
   <path d="m188 321 6 9 6-9m280 0 6 9 6-9m280 0 6 9 6-9" fill="#4ee1d0"/>
   <g data-stack-part="VM 1" transform="translate(68 336)" filter="url(#vm-stack-shadow)">
    <path d="m0 14 17-13h252l-17 13Z" fill="#3189a7" stroke="#6be4ee"/><path d="m252 14 17-13v88l-17 13Z" fill="#123952" stroke="#5ac8df"/>
    <rect y="14" width="252" height="88" rx="8" fill="url(#vm-guest-face)" stroke="#63deeb" stroke-width="1.5"/>
    <rect x="94" y="27" width="64" height="38" rx="5" fill="url(#vm-screen)" stroke="#a3eeff" stroke-width="1.5"/><path d="M101 35h42m-42 6h29" stroke="#d7faff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/><path d="M126 65v7m-15 2h30" stroke="#9deafa" stroke-width="2" stroke-linecap="round"/>
    <text x="126" y="88" text-anchor="middle" fill="#f4fbff" font-family="system-ui,sans-serif" font-size="14" font-weight="800">VM 01</text><text x="126" y="99" text-anchor="middle" fill="#b9d8e8" font-family="system-ui,sans-serif" font-size="9">GUEST OS + APPLICATION</text>
   </g>
   <g data-stack-part="VM 2" transform="translate(354 336)" filter="url(#vm-stack-shadow)">
    <path d="m0 14 17-13h252l-17 13Z" fill="#6858c9" stroke="#b6a8ff"/><path d="m252 14 17-13v88l-17 13Z" fill="#322960" stroke="#a795ff"/>
    <rect y="14" width="252" height="88" rx="8" fill="url(#vm-guest-face)" stroke="#aa98ff" stroke-width="1.5"/>
    <rect x="94" y="27" width="64" height="38" rx="5" fill="url(#vm-screen)" stroke="#c4b8ff" stroke-width="1.5"/><path d="M101 35h42m-42 6h29" stroke="#e6e1ff" stroke-opacity=".85" stroke-width="2" stroke-linecap="round"/><path d="M126 65v7m-15 2h30" stroke="#bcb0ff" stroke-width="2" stroke-linecap="round"/>
    <text x="126" y="88" text-anchor="middle" fill="#f4fbff" font-family="system-ui,sans-serif" font-size="14" font-weight="800">VM 02</text><text x="126" y="99" text-anchor="middle" fill="#b9d8e8" font-family="system-ui,sans-serif" font-size="9">GUEST OS + APPLICATION</text>
   </g>
   <g data-stack-part="VM 3" transform="translate(640 336)" filter="url(#vm-stack-shadow)">
    <path d="m0 14 17-13h252l-17 13Z" fill="#3189a7" stroke="#6be4ee"/><path d="m252 14 17-13v88l-17 13Z" fill="#123952" stroke="#5ac8df"/>
    <rect y="14" width="252" height="88" rx="8" fill="url(#vm-guest-face)" stroke="#63deeb" stroke-width="1.5"/>
    <rect x="94" y="27" width="64" height="38" rx="5" fill="url(#vm-screen)" stroke="#a3eeff" stroke-width="1.5"/><path d="M101 35h42m-42 6h29" stroke="#d7faff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/><path d="M126 65v7m-15 2h30" stroke="#9deafa" stroke-width="2" stroke-linecap="round"/>
    <text x="126" y="88" text-anchor="middle" fill="#f4fbff" font-family="system-ui,sans-serif" font-size="14" font-weight="800">VM 03</text><text x="126" y="99" text-anchor="middle" fill="#b9d8e8" font-family="system-ui,sans-serif" font-size="9">GUEST OS + APPLICATION</text>
   </g>
  </svg>`;
  const vmStart=document.getElementById('vm-start'),vmStartPager=vmStart?.querySelector('.pager');
  if(vmStartPager&&!vmStart.querySelector('.vm-architecture')){
   const architecture=document.createElement('figure');architecture.className='vm-architecture';architecture.setAttribute('role','img');architecture.setAttribute('aria-label','Three-dimensional VMware stack showing a physical server running the ESXi hypervisor, which hosts three separate virtual machines.');architecture.innerHTML=vmStackDiagramMarkup()+'<figcaption class="vm-architecture-caption">ESXi runs directly on the physical server and shares its hardware across isolated guest VMs. vCenter is the separate management plane for multiple hosts.</figcaption>';vmStart.querySelector('.om')?.append(architecture);
  }
  const vmReady=document.getElementById('vm-ready'),vmReadyPager=vmReady?.querySelector('.pager');
  if(vmReadyPager&&!vmReady.querySelector('.vm-ready-list')){
   const readiness=document.createElement('section');readiness.setAttribute('aria-label','VMware production readiness gate');readiness.innerHTML='<h3>Production readiness evidence gate</h3><p class="vm-readiness"><b>Release and entitlement matter:</b> product packaging, feature availability, lifecycle dates and supported procedures change. Verify the exact target release and license with Broadcom before using these examples as a design.</p><div class="vm-ready-list"><label><input type="checkbox"> Exact ESXi, vCenter, firmware, driver and hardware combination checked in the current compatibility guide.</label><label><input type="checkbox"> DNS, NTP, certificates, management access and workload VLANs tested and documented.</label><label><input type="checkbox"> Cluster HA admission control and surviving-host capacity validated against a failure scenario.</label><label><input type="checkbox"> vCenter configuration backup and independent VM backup completed; isolated restore verified.</label><label><input type="checkbox"> Named accounts, least privilege, MFA, host security settings and central audit logs reviewed.</label><label><input type="checkbox"> Lifecycle Manager patch workflow, maintenance evacuation and rollback path rehearsed.</label><label><input type="checkbox"> Application owner, service checks, recovery objectives and incident runbooks assigned.</label><label><input type="checkbox"> Lab-only simulations are not being treated as proof of a supported production configuration.</label></div><h3>Official references</h3><ul><li><a href="https://techdocs.broadcom.com/us/en/vmware-cis/vsphere.html" target="_blank" rel="noopener">Broadcom VMware vSphere documentation</a></li><li><a href="https://compatibilityguide.broadcom.com/" target="_blank" rel="noopener">Broadcom compatibility guide</a></li><li><a href="https://support.broadcom.com/group/ecx/productlifecycle" target="_blank" rel="noopener">Broadcom product lifecycle information</a></li></ul>';
   vmReadyPager.before(readiness);
  }
  const vmHa=document.getElementById('vm-ha'),vmHaPager=vmHa?.querySelector('.pager');
  if(vmHaPager&&!document.getElementById('vm-cluster-lab')){
   const lab=document.createElement('section');lab.id='vm-cluster-lab';lab.className='vm-lab';lab.setAttribute('aria-label','Simulated vSphere cluster operations lab');
   lab.innerHTML='<div class="vm-lab-head"><b>vSPHERE LAB · SIMULATED TELEMETRY</b><div class="row"><span class="vm-status" id="vm-phase">READY · IDLE</span><span class="vm-health" id="vm-health">HEALTHY</span></div></div><p><b>vMotion is not HA:</b> vMotion transfers a running VM’s compute state to a compatible destination; the VM files stay on storage accessible to both hosts. A host failure stops its VMs. vSphere HA may restart eligible VMs on surviving hosts after failure detection, causing an outage—not a live migration. Real behavior depends on release, licensing, cluster configuration, datastore/network access, quorum and spare capacity.</p><p>This interactive lab is fictional browser-only teaching data. It does not connect to ESXi or vCenter, execute PowerCLI, or verify a real cluster.</p><div class="vm-lab-diagram" tabindex="0" aria-label="Three-node simulated vSphere cluster; swipe horizontally on narrow screens"><div class="vm-diagram-source">▣ vCenter Server · cluster control</div><svg class="vm-diagram-links" viewBox="0 0 1000 350" preserveAspectRatio="none" aria-hidden="true"><path d="M500 58 C500 124 170 112 170 206"/><path d="M500 58 C500 124 500 150 500 206"/><path d="M500 58 C500 124 830 112 830 206"/></svg><div class="vm-host-row" role="group" aria-label="Interactive simulated ESXi hosts">'+vmHostsMarkup(true)+'</div></div><div class="vm-lab-controls"><div><small>VM to migrate</small><b>web-01</b></div><div><small>Current host</small><b id="vm-source">ESXi 01</b></div><label for="vm-destination">vMotion destination<select id="vm-destination"><option value="2">ESXi 02</option><option value="3">ESXi 03</option></select></label><button type="button" class="go" id="vm-migrate">Start vMotion</button></div><ol class="vm-stages" aria-label="vMotion stages"><li data-vm-stage="1">1 · Validate compatibility, capacity and network</li><li data-vm-stage="2">2 · Copy memory while the VM runs</li><li data-vm-stage="3">3 · Brief cutover; verify the guest service</li></ol><p class="vm-lab-message" id="vm-message" aria-live="polite">Ready: web-01 runs on ESXi 01. Choose a destination and start the vMotion simulation.</p><div class="row"><button type="button" id="vm-reset">Reset simulation</button></div><details class="vm-failure-lab"><summary>Advanced scenario: simulate ESXi host failure and HA restart</summary><p>Select a host in the diagram first. This scenario is separate from vMotion.</p><p><b>What the simulation shows:</b> affected VMs pause on the failed host, then appear on a surviving host after a simulated HA restart delay. This models a short service outage; it does not perform vMotion from a failed host.</p><p><b>On a real cluster:</b> HA restart requires eligible VMs, functioning cluster/management networking, accessible storage, remaining host capacity and correctly configured admission control/HA. Validate host isolation response and recovery behavior against the current Broadcom documentation and your runbook.</p><button type="button" id="vm-fail">Fail selected simulated host</button></details><div class="vm-event-log" id="vm-log" aria-label="Simulated event log">LAB READY — NO VMWARE SYSTEM CONNECTED</div>';
   lab.querySelector('.vm-lab-head').nextElementSibling.innerHTML='<b>vMotion is not HA:</b> vMotion transfers a running VM’s compute state to a compatible destination; the VM files stay on storage accessible to both hosts. A host failure stops its VMs. vSphere HA may restart eligible VMs on surviving hosts after failure detection, causing an outage—not a live migration. Real behavior depends on release, licensing, HA/host communication, datastore and network access, admission control, and spare capacity.';
   vmHaPager.before(lab);
   const hosts=[...lab.querySelectorAll('[data-vm-host]')],health=lab.querySelector('#vm-health'),phase=lab.querySelector('#vm-phase'),message=lab.querySelector('#vm-message'),log=lab.querySelector('#vm-log'),destination=lab.querySelector('#vm-destination'),sourceLabel=lab.querySelector('#vm-source'),migrate=lab.querySelector('#vm-migrate'),fail=lab.querySelector('#vm-fail'),stages=[...lab.querySelectorAll('[data-vm-stage]')];
   destination.insertAdjacentHTML('afterbegin','<option value="1">ESXi 01</option>');
   let busy=false,failedHosts=new Set(),timers=[],flight=null;
   const write=text=>{message.textContent=text;log.textContent=(log.textContent+'\n'+new Date().toLocaleTimeString()+'  '+text).split('\n').slice(-5).join('\n');log.scrollTop=log.scrollHeight};
   const hostForVm=name=>lab.querySelector('[data-vm="'+name+'"]')?.closest('[data-vm-host]');
   const guests=host=>host?.querySelector('.vm-guests');
   const showStage=n=>stages.forEach(stage=>stage.classList.toggle('on',stage.dataset.vmStage===String(n)));
   const updateHealth=()=>{health.textContent=failedHosts.size?'DEGRADED · SIMULATED':'HEALTHY';health.classList.toggle('is-degraded',!!failedHosts.size)};
   const updateControls=()=>{const vm=hostForVm('web-01'),source=vm?.dataset.vmHost;sourceLabel.textContent=source?'ESXi '+String(source).padStart(2,'0'):'Not found';[...destination.options].forEach(option=>{const host=hosts.find(item=>item.dataset.vmHost===option.value);option.disabled=!host||option.value===source||failedHosts.has(option.value)});if(destination.selectedOptions[0]?.disabled){const next=[...destination.options].find(option=>!option.disabled);if(next)destination.value=next.value}migrate.disabled=busy||!destination.selectedOptions.length||destination.selectedOptions[0].disabled};
   const reset=()=>{timers.forEach(timer=>clearTimeout(timer));timers=[];flight?.remove();flight=null;busy=false;failedHosts.clear();hosts.forEach((host,index)=>{host.classList.remove('vm-failed','vm-restarting');host.setAttribute('aria-pressed','false');guests(host).innerHTML='<span class="vm-guest" data-vm="'+['web-01','api-01','db-01'][index]+'">'+['web-01','api-01','db-01'][index]+'</span>'});phase.textContent='READY · IDLE';updateHealth();showStage(0);fail.disabled=false;destination.disabled=false;updateControls();log.textContent='LAB RESET — NO VMWARE SYSTEM CONNECTED';write('Ready: web-01 runs on ESXi 01. Choose a destination and start the vMotion simulation.')};
   hosts.forEach(host=>host.addEventListener('click',()=>{if(busy)return;hosts.forEach(item=>item.setAttribute('aria-pressed',String(item===host)));write('Selected ESXi '+host.dataset.vmHost+'. Host failure is separate from vMotion.')}));
   destination.addEventListener('change',updateControls);
   migrate.addEventListener('click',()=>{if(busy)return;const vm=lab.querySelector('[data-vm="web-01"]'),source=vm?.closest('[data-vm-host]'),target=hosts.find(host=>host.dataset.vmHost===destination.value);if(!source){write('web-01 is missing. Reset the simulation to restore the initial state.');return}if(failedHosts.has(source.dataset.vmHost)){phase.textContent='BLOCKED · SOURCE HOST DOWN';write('web-01 is on a failed host. vMotion needs an active source; use the HA/restore runbook instead.');return}if(!target||target===source||failedHosts.has(target.dataset.vmHost)){write('Choose a different healthy destination host.');return}busy=true;migrate.disabled=true;destination.disabled=true;fail.disabled=true;vm.classList.add('vm-migrating');showStage(1);phase.textContent='vMOTION · PRE-CHECK';write('1/3 Pre-check passed in the model: '+source.querySelector('b').textContent+' → '+target.querySelector('b').textContent+'. Confirm CPU/EVC compatibility, resources, VM networks and accessible storage in a real cluster.');timers.push(setTimeout(()=>{showStage(2);phase.textContent='vMOTION · MEMORY COPY';write('2/3 vMotion copies memory while the VM runs. VM files remain on the shared datastore; Storage vMotion is a different operation.');const from=vm.getBoundingClientRect(),to=guests(target).getBoundingClientRect();flight=vm.cloneNode(true);flight.removeAttribute('data-vm');flight.classList.remove('vm-migrating');flight.classList.add('vm-flight');flight.style.left=from.left+'px';flight.style.top=from.top+'px';document.body.append(flight);requestAnimationFrame(()=>flight.style.transform='translate('+(to.left-from.left)+'px,'+(to.top-from.top)+'px')},350));timers.push(setTimeout(()=>{guests(target).append(vm);flight?.remove();flight=null;vm.classList.remove('vm-migrating');busy=false;destination.disabled=false;fail.disabled=false;showStage(3);phase.textContent='VMOTION COMPLETE · ESXi '+target.dataset.vmHost;updateControls();write('3/3 Cutover complete: web-01 moved to ESXi '+target.dataset.vmHost+' in this simulation. Verify guest network and application health; no real VM moved.')},1550))});
   fail.addEventListener('click',()=>{if(busy){write('Wait for the current simulated operation to finish first.');return}const failed=hosts.find(host=>host.getAttribute('aria-pressed')==='true');if(!failed){write('Select a host in the diagram first. No host has failed.');return}if(failedHosts.has(failed.dataset.vmHost)){write('That host is already down in this simulation.');return}const survivors=hosts.filter(host=>!failedHosts.has(host.dataset.vmHost)&&host!==failed);if(!survivors.length){write('Cannot simulate another failure: at least one healthy host must remain for HA to restart VMs.');return}failedHosts.add(failed.dataset.vmHost);failed.classList.add('vm-failed');updateHealth();updateControls();const affected=[...guests(failed).querySelectorAll('.vm-guest')];affected.forEach(vm=>vm.classList.add('vm-restarting'));busy=true;fail.disabled=true;destination.disabled=true;phase.textContent='HA · FAILURE DETECTED';showStage(1);write('Host failure detected in the model. VMs on ESXi '+failed.dataset.vmHost+' are unavailable while HA evaluates recovery. This is not live migration.');timers.push(setTimeout(()=>{if(!affected.length){busy=false;fail.disabled=false;destination.disabled=false;phase.textContent='HA · NO VMs TO RESTART';updateControls();return}affected.forEach(vm=>{const target=survivors.slice().sort((a,b)=>guests(a).querySelectorAll('.vm-guest').length-guests(b).querySelectorAll('.vm-guest').length)[0];if(!target){vm.classList.remove('vm-restarting');return}guests(target).append(vm);vm.classList.remove('vm-restarting')});busy=false;fail.disabled=false;destination.disabled=false;showStage(3);phase.textContent='HA RESTART COMPLETE · SIMULATED';updateHealth();updateControls();write('HA restart completed in the model after a simulated outage. '+affected.map(vm=>vm.textContent).join(', ')+' restarted on surviving hosts. Real recovery time and placement depend on configuration and capacity.')},1800))});
   lab.querySelector('#vm-reset').addEventListener('click',reset);updateControls();
  }
 const sim=document.getElementById('nx-sim');
 if(sim){
  const nodes=[...sim.querySelectorAll('[data-node]')],health=document.getElementById('nx-health'),message=document.getElementById('nx-message'),log=document.getElementById('nx-log'),migrationIndicator=document.getElementById('nx-migration-indicator'),failButton=document.getElementById('nx-fail'),migrateButton=document.getElementById('nx-migrate'),placeButton=document.getElementById('nx-place'),targetSelect=document.getElementById('nx-target'),sourceLabel=document.getElementById('nx-source'),steps=[...sim.querySelectorAll('[data-migration-step]')];
  let failed=false,tick=0,vmSequence=3,migrating=false,migrationTimers=[],flight=null;
  const write=text=>{message.textContent=text;const stamp=new Date().toLocaleTimeString();log.textContent=(log.textContent+'\n'+stamp+'  '+text).split('\n').slice(-5).join('\n');log.scrollTop=log.scrollHeight};
  const updateCount=()=>{document.getElementById('nx-vms').textContent=String(sim.querySelectorAll('.nx-vm-chip').length)};
  const setHealthy=()=>{health.textContent=failed?'DEGRADED · SIMULATED':'HEALTHY';health.style.color=failed?'var(--bad)':'';health.style.borderColor=failed?'var(--bad)':''};
  const setMigrationIndicator=text=>{migrationIndicator.textContent=text};
  const showStep=n=>steps.forEach(step=>step.classList.toggle('on',step.dataset.migrationStep===String(n)));
  const refreshMigrationControls=()=>{const vm=sim.querySelector('[data-vm="web-01"]'),source=vm?.closest('[data-node]');sourceLabel.textContent=source?'Node '+String(source.dataset.node).padStart(2,'0'):'Not found';[...targetSelect.options].forEach(option=>{const node=nodes.find(item=>item.dataset.node===option.value);option.disabled=!node||node===source||node.classList.contains('nx-fault')});if(targetSelect.selectedOptions[0]?.disabled){const next=[...targetSelect.options].find(option=>!option.disabled);if(next)targetSelect.value=next.value}migrateButton.disabled=migrating||!targetSelect.selectedOptions.length||targetSelect.selectedOptions[0].disabled};
  const reset=()=>{migrationTimers.forEach(timer=>clearTimeout(timer));migrationTimers=[];flight?.remove();flight=null;migrating=false;failed=false;vmSequence=3;setMigrationIndicator('READY · IDLE');targetSelect.disabled=false;migrateButton.disabled=false;failButton.disabled=false;placeButton.disabled=false;nodes.forEach((node,index)=>{node.classList.remove('nx-fault');node.setAttribute('aria-pressed','false');node.querySelector('.nx-guests').innerHTML=index===0?'<span class="nx-vm-chip" data-vm="web-01">web-01</span>':index===1?'<span class="nx-vm-chip" data-vm="api-01">api-01</span>':'<span class="nx-vm-chip" data-vm="db-01">db-01</span>'});targetSelect.value='2';showStep(0);setHealthy();updateCount();refreshMigrationControls();log.textContent='00:00:00  LAB SIMULATOR RESET — NO CLUSTER CONNECTED';write('Ready: web-01 is on Node 01. Choose a destination and start migration.')};
  failButton.addEventListener('click',()=>{if(migrating){write('Wait for the migration scenario to finish before simulating a failure.');return}const node=nodes.find(item=>item.getAttribute('aria-pressed')==='true');if(!node){write('Select a node in the model first. No node has been degraded.');return}if(node.classList.contains('nx-fault')){write('Node '+node.dataset.node+' is already marked down in this simulation.');return}failed=true;node.classList.add('nx-fault');setHealthy();setMigrationIndicator('HOST FAILURE · SIMULATED');refreshMigrationControls();write('Node '+node.dataset.node+' marked unavailable in the model. VMs stay on that host; host-failure recovery/HA is separate from live migration.')});
  placeButton.addEventListener('click',()=>{if(migrating){write('Wait for the migration scenario to finish before adding another VM.');return}const available=nodes.filter(node=>!node.classList.contains('nx-fault')).sort((a,b)=>a.querySelectorAll('.nx-vm-chip').length-b.querySelectorAll('.nx-vm-chip').length);if(!available.length){write('No healthy simulated node is available for placement.');return}const target=available[0],name='web-'+String(++vmSequence).padStart(2,'0'),chip=document.createElement('span');chip.className='nx-vm-chip';chip.dataset.vm=name;chip.textContent=name;target.querySelector('.nx-guests').append(chip);updateCount();write('Placed '+name+' on simulated node '+target.dataset.node+'. This is browser-only; check real capacity and policy in Prism before deploying.')});
  migrateButton.addEventListener('click',()=>{
   if(migrating)return;
   const vm=sim.querySelector('[data-vm="web-01"]'),source=vm?.closest('[data-node]');
   if(!source){write('The demo VM web-01 is missing. Reset the simulation to restore the initial state.');return}
   if(source.classList.contains('nx-fault')){setMigrationIndicator('BLOCKED · SOURCE HOST DOWN');write('web-01 is on a simulated failed host. Live migration needs an active source; use the documented host-failure/HA recovery procedure instead.');return}
   const target=nodes.find(node=>node.dataset.node===targetSelect.value);
   if(!target||target===source||target.classList.contains('nx-fault')){write('Choose a different healthy destination host.');return}
   migrating=true;migrateButton.disabled=true;targetSelect.disabled=true;failButton.disabled=true;placeButton.disabled=true;vm.classList.add('nx-migrating');showStep(1);setMigrationIndicator('LIVE MIGRATION · PRE-CHECK');
   write('1/3 Pre-check passed in the model: Node '+source.dataset.node+' → Node '+target.dataset.node+'. A real move also needs compatible CPUs, free capacity, VM network access and shared storage.');
   migrationTimers.push(setTimeout(()=>{showStep(2);setMigrationIndicator('LIVE MIGRATION · COPYING MEMORY');write('2/3 Live migration: web-01 keeps running while AHV pre-copies its memory. AOS keeps the virtual disk available to both hosts.');const from=vm.getBoundingClientRect(),to=target.querySelector('.nx-guests').getBoundingClientRect();flight=vm.cloneNode(true);flight.removeAttribute('data-vm');flight.classList.remove('nx-migrating');flight.classList.add('nx-flight');flight.style.left=from.left+'px';flight.style.top=from.top+'px';document.body.append(flight);requestAnimationFrame(()=>{flight.style.transform='translate('+(to.left-from.left)+'px,'+(to.top-from.top)+'px)'});},300));
   migrationTimers.push(setTimeout(()=>{target.querySelector('.nx-guests').append(vm);flight?.remove();flight=null;vm.classList.remove('nx-migrating');migrating=false;targetSelect.disabled=false;failButton.disabled=false;placeButton.disabled=false;showStep(3);setMigrationIndicator('MIGRATION COMPLETE · NODE '+target.dataset.node);refreshMigrationControls();updateCount();write('3/3 Cutover complete: web-01 moved from Node '+source.dataset.node+' to Node '+target.dataset.node+' in this simulation. Check guest network and application health; no real VM was moved.')},1450));
  });
  document.getElementById('nx-reset').addEventListener('click',reset);
  targetSelect.addEventListener('change',refreshMigrationControls);
  nodes.forEach(node=>node.addEventListener('click',()=>{if(migrating)return;nodes.forEach(item=>item.setAttribute('aria-pressed',String(item===node)));write('Selected Node '+node.dataset.node+'. Host-failure simulation is separate and only runs if you choose it below.')}));
  refreshMigrationControls();
  const sample=()=>{if(sim.closest('.view').hidden)return;tick++;document.getElementById('nx-cpu').textContent=(failed?34:24)+Math.round(Math.random()*18)+'%';document.getElementById('nx-capacity').textContent=(41+Math.round(Math.random()*3))+'%';document.getElementById('nx-latency').textContent=(failed?4:2)+Math.round(Math.random()*3)+' ms';updateCount();if(tick%4===0)log.textContent=log.textContent.split('\n').concat(new Date().toLocaleTimeString()+'  SIMULATED SAMPLE · metrics are illustrative').slice(-5).join('\n')};
  sample();setInterval(sample,2200);
 }
})();
;
(()=>{
 const intro=document.querySelector('#lifecycle-satellite-architecture');
 if(!intro||intro.querySelector('.fleet-hero'))return;
 const art='<div class="fleet-hero" role="img" aria-label="Architecture graphic: trusted repositories flow through a central Linux fleet manager to site proxies and managed RHEL and SUSE systems"><div class="fleet-hero-copy"><small>CONTROL · CONTENT · COMPLIANCE</small><strong>One trusted source.<br>Every site in sync.</strong><span>Curate → distribute → patch → verify</span></div><div class="fleet-hero-flow" aria-hidden="true"><div class="fleet-hero-node"><span class="fleet-hero-cube"><i>📦</i></span><b>Repos</b></div><span class="fleet-hero-link"><i></i></span><div class="fleet-hero-node primary"><span class="fleet-hero-cube"><i>🛰️</i></span><b>Manager</b></div><span class="fleet-hero-link"><i></i></span><div class="fleet-hero-node"><span class="fleet-hero-cube"><i>🌐</i></span><b>Proxy</b></div><span class="fleet-hero-link"><i></i></span><div class="fleet-hero-node"><span class="fleet-hero-cube"><i>🐧</i></span><b>Fleet</b></div></div><div class="fleet-hero-orbit" aria-hidden="true"></div></div>';
 intro.querySelector('.ticket').insertAdjacentHTML('afterend',art);
})();
;
(()=>{
 const template=document.getElementById('automation-tools');
 const view=document.getElementById('v-ans');
 const content=view&&view.querySelector('.track>div:last-child');
 const side=view&&view.querySelector('.side');
 if(!template||!content||!side||content.querySelector('#ans-terraform'))return;
 content.insertAdjacentHTML('beforeend',template.innerHTML);
 side.insertAdjacentHTML('beforeend','<a href="#ans-terraform">🏗️ Terraform · provisioning</a><a href="#ans-salt">🧂 Salt · fleet states</a><a href="#ans-puppet">🐶 Puppet · configuration</a>');
 const next=document.querySelector('#ans-prod .pager .go');
 if(next)next.href='#ans-terraform';
 const mapCard=document.querySelector('#v-home .map a[data-t="ans"]');
 if(mapCard){
  mapCard.querySelector('b').textContent='Automation';
  const labels=mapCard.querySelectorAll('small');
  if(labels[0])labels[0].textContent='Provision and configure infrastructure';
  if(labels[1])labels[1].textContent='14 guided missions';
  const total=document.querySelector('[data-map-missions]');
  if(total)total.textContent=String((parseInt(total.textContent,10)||0)+3);
 }
 const menu=[...document.querySelectorAll('nav .menu-group')].find(group=>group.querySelector('button')?.textContent.trim().startsWith('Automation'));
 const dropdown=menu&&menu.querySelector('.menu-dropdown');
 if(dropdown)dropdown.insertAdjacentHTML('beforeend','<a href="#ans-terraform">Terraform</a><a href="#ans-salt">Salt</a><a href="#ans-puppet">Puppet</a>');
})();
;
(()=>{
 const template=document.getElementById('library-cert-center');
 const intro=document.querySelector('#v-library h1+p');
 if(template&&intro)intro.insertAdjacentHTML('afterend',template.innerHTML);
})();
;
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,c,h,p)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;if(p)p.append(e);return e};
const btn=(label,fn,p,c)=>{const b=el('button',c||'',label,p);b.type='button';b.onclick=fn;return b};
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
let save={done:[],ck:{}};try{save=Object.assign(save,JSON.parse(localStorage.getItem('novamart'))||{})}catch(e){}
const store=()=>{try{localStorage.setItem('novamart',JSON.stringify(save))}catch(e){}};
const alive=(w,fn,ms)=>setInterval(()=>{if(w.offsetParent)fn()},ms);

const W={
installer(w){const S=[['🌍 Language and keyboard','Pick English and your keyboard layout.'],['📡 Network','Accept DHCP now. Note the address, or reserve it on your router.'],['🗄️ Storage','Choose “Use an entire disk” with LVM. In a lab this erases only the virtual disk.'],['👤 Profile','Name: Manish. Server: novamart-prod. Username: manish. Long passphrase.'],['🔑 SSH','Tick “Install OpenSSH server”. Without it you must use the console.'],['📦 Extra snaps','Select none. Install only what you need later.'],['🔁 Reboot','Remove the ISO, reboot, log in.']];let i=0;const h=el('h4','','',w),p=el('p','','',w),bar=el('div','bar','<u></u>',w),r=el('div','row','',w);
 const show=()=>{h.textContent=S[i][0];p.textContent=S[i][1];bar.firstChild.style.width=(i+1)/S.length*100+'%'};btn('← Back',()=>{i=Math.max(0,i-1);show()},r);btn('Next screen →',()=>{i=(i+1)%S.length;show()},r,'go');show()},
fs(w){const F={'/etc':'Settings: nginx/, systemd units, novamart/novamart.env','/opt':'Add-on software: our app lives in /opt/novamart','/var':'Changing data: logs in /var/log, PostgreSQL data, backups','/home':'People’s files, for example /home/manish','/usr':'Installed programs and libraries','/tmp':'Short-lived scratch files. Never keep anything here','/root':'The administrator’s own home','/proc':'A live window into the kernel: cpuinfo, meminfo'};
 el('b','','📁 / — the root of everything',w);const r=el('div','row','',w),m=el('p','msg','Open a folder.',w);Object.keys(F).forEach(k=>btn('📂 '+k,e=>{$$('button',r).forEach(b=>b.classList.remove('go'));e.currentTarget.classList.add('go');m.textContent=k+' → '+F[k]},r))},
term(w){const O={pwd:'/home/manish',whoami:'manish',hostname:'novamart-prod',ls:'lab  novamart','ls -la':'drwxr-x--- .  drwx------ .ssh  drwxrwxr-x lab','df -h':'Filesystem  Size Used Avail Use%\n/dev/vda2    40G 9.1G   29G  24%','free -h':'       total  used  free\nMem:   3.8Gi 710Mi 2.6Gi',uptime:'up 6 days, load average: 0.08, 0.05, 0.01','systemctl status novamart':'● novamart.service - NovaMart shop\n  Active: active (running)','curl localhost:8000/healthz':'{"status":"ok"}',id:'uid=1000(manish) gid=1000(manish) groups=1000(manish),27(sudo)','ip -br addr':'enp0s3 UP 192.168.1.50/24'};
 const t=el('div','term','',w),o=el('pre','','Simulated terminal. Nothing runs on a real machine. Type help.\n',t),f=el('form','','<span>$</span><input aria-label="Command" autocomplete="off" autocapitalize="off" spellcheck="false">',t),i=$('input',f);
 f.onsubmit=e=>{e.preventDefault();const c=i.value.trim();i.value='';if(!c)return;if(c==='clear'){o.textContent='';return}o.textContent+='$ '+c+'\n'+(c==='help'?Object.keys(O).join(' | ')+' | clear':Object.hasOwn(O,c)?O[c]:'This simulator does not know that one. Type help.')+'\n';o.scrollTop=o.scrollHeight}},
chmod(w){const v=[6,4,0],names=['👤 Owner','👥 Group','🌍 Others'],bits=[[4,'read'],[2,'write'],[1,'run']];const rows=names.map((n,i)=>{const r=el('div','row','<b class="label-min-100">'+n+'</b>',w);bits.forEach(([b,l])=>{const x=btn(l,()=>{v[i]^=b;show()},r);x.dataset.b=b});return r}),m=el('p','msg','',w);
 function show(){rows.forEach((r,i)=>$$('button',r).forEach(b=>{const on=!!(v[i]&+b.dataset.b);b.classList.toggle('go',on);b.setAttribute('aria-pressed',on)}));const s=v.map(n=>(n&4?'r':'-')+(n&2?'w':'-')+(n&1?'x':'-')).join('');m.innerHTML='<code>chmod '+v.join('')+'</code> &nbsp; <code>-'+s+'</code>'+(v[2]&2?' ⚠️ anyone can change this file':'')}show()},
flow(w){const N=['🧑 Customer','🧱 Firewall','🚪 Nginx','🐍 App','🗄️ Database'],on=[1,1,1,1,1];const r=el('div','row','',w),boxes=N.map((n,i)=>{if(i)el('span','','➜',r);return el('div','node',n,r)}),t=el('div','row','Switch off: ',w),m=el('p','msg','',w);
 const fail=['','Connection times out: port 443 is blocked. Check: sudo ufw status','Connection refused: nothing listens. Check: systemctl status nginx','502 Bad Gateway: Nginx cannot reach the app. Check: journalctl -u novamart','503 from /readyz: the app cannot reach its database. Check: systemctl status postgresql'];
 [1,2,3,4].forEach(i=>btn(N[i],e=>{on[i]^=1;e.currentTarget.classList.toggle('go',!on[i]);k=0},t));let k=0;
 const tick=()=>{const stop=on.indexOf(0);k=(k+1)%(stop<0?6:stop+2);boxes.forEach((b,i)=>b.className='node'+(!on[i]?' bad':i<k?' on':''));m.textContent=stop<0?'✅ 200 OK: the request reaches every layer.':'⛔ '+fail[stop]};tick();alive(w,tick,800)},
tank(w){let size=20,used=8;el('div','row','Data used: <input type="range" min="1" max="60" value="8" aria-label="Data used in gigabytes">',w);const box=el('div','bar','<u></u>',w);box.style.height='28px';const m=el('p','msg','',w),r=el('div','row','',w),s=$('input',w);
 function show(){const p=Math.min(100,used/size*100);box.firstChild.style.width=p+'%';box.firstChild.style.background=p>85?'var(--bad)':'var(--a)';m.textContent=(used>size?'💥 Disk full: orders are failing. ':p>85?'⚠️ Alert: ':'')+used+' GB of '+size+' GB'}s.oninput=()=>{used=+s.value;show()};
 btn('lvextend +10G',()=>{if(size<60)size+=10;show()},r,'go');btn('Reset',()=>{size=20;show()},r);show()},
game(w){const G={
 disk:{s:['Alert: shop returns 500. What first?',[['Reboot the server',0,'The evidence is gone and it fails again ten minutes later.'],['Check status, logs and disk',1,'journalctl shows “No space left on device”.'],['Restore last night’s backup',0,'You would throw away today’s orders.']]],
  t:['df -h says / is 100% full. What next?',[['rm -rf /var/log/*',0,'Services lose log folders and you destroy evidence.'],['Find what is large with du',1,'sudo du -xh /var | sort -h | tail shows a 30 GB debug log.'],['Delete the database folder',0,'Every order is gone.']]],
  u:['A debug log filled the disk. Best fix?',[['Truncate it, turn debug off, add rotation and a disk alert',1,'Shop is back, and it will not repeat quietly.'],['Truncate it and go to sleep',0,'It fills again by Friday.']]]},
 loop:{s:['The shop container restarts every few seconds. First move?',[['docker logs shop',1,'Log says: KeyError DATABASE_URL.'],['Rebuild the image with no cache',0,'Ten minutes lost, same crash.'],['Add more memory',0,'Memory was never the problem.']]],
  t:['A setting is missing. How do you fix it?',[['Hard-code the password into the Dockerfile',0,'Now the secret is in every copy of the image.'],['Supply it at run time and use compose with .env',1,'The container stays up.']]],
  u:['It runs. How do you stop it happening again?',[['Fail the pipeline unless a start-up smoke test passes',1,'The next broken release never reaches customers.'],['Remember to be careful',0,'People forget. Automate the check.']]]},
 breach:{s:['Hundreds of failed SSH logins, then one success for user “deploy” at 03:10. First?',[['Contain: isolate the server and tell the incident lead',1,'The attacker loses access; evidence stays.'],['Delete the user and carry on',0,'They may already have another way in.'],['Ignore it, bots are normal',0,'A success after many failures is not normal.']]],
  t:['Next?',[['Preserve logs and a snapshot, then list what that account could reach',1,'You find a token in a file that account could read.'],['Reinstall immediately',0,'You never learn how they got in.']]],
  u:['Recovery?',[['Rebuild from known-good, rotate all reachable secrets, keys only for SSH, review',1,'Clean system and a lesson written down.'],['Change one password and reconnect',0,'Stolen tokens still work.']]]}};
 const g=G[w.dataset.g];let step=0,score=100;const K=['s','t','u'],q=el('h4','','',w),r=el('div','row','',w),m=el('p','msg','',w);m.setAttribute('aria-live','polite');
 function show(){r.innerHTML='';if(step>2){q.textContent='🏁 Resolved. Health: '+score+'/100';btn('Play again',()=>{step=0;score=100;m.textContent='';show()},r);return}const[t,o]=g[K[step]];q.textContent='❤️ '+score+' · '+t;o.map((x,i)=>[x,(i*7+step*3+1)%5]).sort((a,b)=>a[1]-b[1]).forEach(([[l,ok,why]])=>btn(l,e=>{m.textContent=(ok?'✅ ':'❌ ')+why;if(ok){step++;show()}else{score-=20;e.currentTarget.disabled=true;q.textContent='❤️ '+score+' · '+t}},r))}show()},
graph(w){let c=[{id:0,l:0,p:[]}],head=0,branch=false,tip=[0,null];const svg=el('div','','',w);svg.style.overflowX='auto';const r=el('div','row','',w),m=el('p','msg','You are on main.',w);
 const add=(l,p)=>{const n={id:c.length,l,p};c.push(n);tip[l]=n.id};
 function draw(){const W2=Math.max(320,c.length*62+40);let s='<svg width="'+W2+'" height="110" role="img" aria-label="Commit graph">';c.forEach(n=>n.p.forEach(p=>{const a=c[p];s+='<line x1="'+(a.id*62+30)+'" y1="'+(a.l*48+30)+'" x2="'+(n.id*62+30)+'" y2="'+(n.l*48+30)+'" stroke="var(--'+(n.l||a.l?'b':'a')+')" stroke-width="3"/>'}));c.forEach(n=>{s+='<circle cx="'+(n.id*62+30)+'" cy="'+(n.l*48+30)+'" r="11" fill="var(--'+(n.l?'b':'a')+')"'+(tip[head]===n.id?' stroke="var(--ink)" stroke-width="4"':'')+'/><text x="'+(n.id*62+30)+'" y="'+(n.l*48+54)+'" text-anchor="middle" font-size="11" fill="var(--mut)">c'+n.id+'</text>'});svg.innerHTML=s+'</svg>';svg.scrollLeft=W2}
 btn('git commit',()=>{if(c.length>14)return;add(head,[tip[head]]);m.textContent='New commit on '+(head?'feat/coupons':'main');draw()},r,'go');
 btn('git switch -c feat',()=>{if(!branch){branch=true;tip[1]=tip[0]}head=1;m.textContent='On feat/coupons. Commit to see the branch split away.';draw()},r);
 btn('git switch main',()=>{head=0;m.textContent='On main.';draw()},r);
 btn('git merge feat',()=>{if(head){m.textContent='Switch to main first.';return}if(!branch||c[tip[1]].l!==1){m.textContent='Nothing new on the branch to merge.';return}add(0,[tip[0],tip[1]]);branch=false;tip[1]=null;m.textContent='Merged. The merge commit has two parents.';draw()},r);
 btn('Reset',()=>{c=[{id:0,l:0,p:[]}];head=0;branch=false;tip=[0,null];m.textContent='You are on main.';draw()},r);draw()},
conflict(w){el('div','code','<pre>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD\ntotal = price - coupon\n=======\ntotal = price + delivery\n&gt;&gt;&gt;&gt;&gt;&gt;&gt; main</pre>',w);const r=el('div','row','',w),m=el('p','msg','Meera added coupons. Main added delivery fees. Both matter.',w);
 [['Keep mine','total = price - coupon','❌ Delivery fees vanish. The shop loses money.'],['Keep theirs','total = price + delivery','❌ Coupons vanish. Customers complain.'],['Combine both','total = price - coupon + delivery','✅ Both intentions survive. Now run the tests, git add, git commit.']].forEach(([l,c,t])=>btn(l,()=>m.innerHTML='<code>'+c+'</code><br>'+t,r))},
undo(w){const r=el('div','row','',w),m=el('p','msg','',w);[['I edited a file and want the old one back','git restore app.py','Your edits are lost for good, so look at git diff first.'],['I staged the wrong file','git restore --staged secret.env','The file stays on disk; it just leaves the next commit.'],['Bad commit, not pushed yet','git reset --soft HEAD~1','The commit disappears, your changes stay staged.'],['Bad commit already pushed','git revert COMMIT_ID','Adds a new opposite commit. Safe for everyone else.'],['Half done, need to switch branch','git stash push -m "wip"','Bring it back with git stash pop.']].forEach(([l,c,t])=>btn(l,()=>m.innerHTML='<code>'+c+'</code><br>'+t,r))},
pipe(w){const S=[['🌿','Branch'],['👀','Review'],['🧪','CI checks'],['🧱','Build'],['🔎','Image scan'],['🧾','SBOM'],['📤','Registry'],['🎭','Staging'],['✅','Smoke test'],['✋','Approval'],['🚀','Production'],['📈','Observe']];let bad=-1,i=-1,run=false;const r=el('div','row','',w),nodes=S.map(([ic,n],k)=>{const x=btn(ic+'<br>'+n,()=>{if(run)return;bad=bad===k?-1:k;i=-1;paint();m.textContent=bad<0?'No failure planted.':'💣 Failure planted at '+n+'. Run the pipeline to see the gate.'},r,'node');return x}),c=el('div','row','',w),m=el('p','msg','Choose a stage to simulate a failure, then run the complete release flow.',w);
 const why=['A branch is missing its required pull request.','Review is incomplete, so protected main cannot accept the change.','Lint, unit tests or dependency checks failed; stop before building.','The image build failed; the last working release stays live.','A high-risk image finding blocks publication.','The SBOM or provenance record is missing; do not promote an unknown artifact.','The registry rejected the publish; staging cannot use this build.','The staging rollout failed; production is untouched.','A smoke or readiness check failed; keep the release out of production.','Approval was denied; the tested artifact remains in staging.','Production health failed; roll back to the last healthy revision.','Health or error-rate signals degraded; pause and roll back or roll forward deliberately.'];
 const paint=()=>nodes.forEach((n,k)=>n.className='node'+(k<i?' ok':k===i?(k===bad?' bad':run?' run':' ok'):''));
 btn('▶ Run pipeline',()=>{if(run)return;run=true;i=0;paint();m.textContent='Running the change from branch through production…';const t=setInterval(()=>{if(i===bad){run=false;clearInterval(t);paint();m.textContent='🛑 '+why[i];return}if(i===S.length-1){run=false;clearInterval(t);paint();m.textContent='🎉 Release verified. The same tested artifact reached production; health checks are green.';return}i++;paint()},650)},c,'go')},
life(w){const S=['none','created','running','stopped'];let s=0;const r=el('div','row','',w),n=['∅ No container','📦 Created','🟢 Running','⏸️ Exited'].map(t=>el('div','node',t,r)),c=el('div','row','',w),m=el('p','msg','',w);
 const show=t=>{n.forEach((x,i)=>x.className='node'+(i===s?' on':''));m.textContent=t||'State: '+S[s]};
 [['docker create',[0],1],['docker start',[1,3],2],['docker run',[0],2],['docker stop',[2],3],['docker rm',[1,3],0]].forEach(([l,from,to])=>btn(l,()=>{if(from.includes(s)){s=to;show()}else show('❌ '+l+' does not work while the container is '+S[s]+'.')},c));show()},
layers(w){const L=['FROM python:3.13-slim','Create the app user','COPY requirements.txt','Install Python wheels','COPY app.py','Set USER, health check and CMD'],r=el('div','row','Changed input: ',w),box=el('div','docker-layers','',w),m=el('p','msg','Choose an input to see which layers lose their cache.',w),log=el('pre','docker-build-log','All six layers are cached from the last successful build.',w);let changedFrom=null,lastBuiltFrom=null;m.setAttribute('aria-live','polite');log.setAttribute('aria-live','polite');
 const show=()=>{box.innerHTML='';L.forEach((l,i)=>{const rebuilt=lastBuiltFrom!==null&&i>=lastBuiltFrom,invalid=changedFrom!==null&&i>=changedFrom,node=el('div','docker-layer'+(rebuilt?' rebuilt':invalid?' invalid':''),'',box);el('span','',String(i+1).padStart(2,'0')+' · '+l,node);el('b','',rebuilt?'REBUILT':invalid?'INVALIDATED':'CACHED',node)})};
 const build=()=>{if(changedFrom===null){m.textContent='Nothing changed. An identical build reuses all six layers.';return}const first=changedFrom,count=L.length-first;lastBuiltFrom=first;changedFrom=null;show();log.textContent=L.map((l,i)=>'#'+(i+1)+' '+(i>=first?'BUILT':'CACHED')+' · '+l).join('\n');m.textContent='Build complete: '+count+' layer'+(count===1?'':'s')+' rebuilt; '+(L.length-count)+' reused. The next unchanged build reuses all six.'};
 [['app.py',4],['requirements.txt',2],['base image',0]].forEach(([l,i])=>btn(l,()=>{changedFrom=i;lastBuiltFrom=null;show();m.textContent=(L.length-i)+' of 6 layers are invalidated from '+l+' onward.'},r));btn('▶ Build with cache',build,r,'go');btn('Reset lab',()=>{changedFrom=null;lastBuiltFrom=null;log.textContent='All six layers are cached from the last successful build.';m.textContent='Choose an input to see which layers lose their cache.';show()},r);show()},
netmap(w){const r=el('div','row','',w),m=el('p','msg','',w);[['🌍 Browser','Reaches only the published port of the shop.'],['➜'],['🛒 shop :8000','On both networks. Calls the database by the name “db”.'],['➜'],['🗄️ db :5432','On the back network only, with no published port.'],['➜'],['💽 pgdata','A volume. It outlives the container.']].forEach(([n,t])=>t?btn(n,()=>m.textContent=t,r,'node'):el('span','',n,r))},
compose(w){w.classList.add('docker-compose-lab');el('p','msg','Browser-only simulation. No Docker commands run.',w);const flow=el('div','docker-compose-flow','',w),browser=el('div','docker-service healthy','',flow),shopArrow=el('span','docker-stack-arrow','→ front',flow),shop=el('div','docker-service','',flow),dbArrow=el('span','docker-stack-arrow','→ back',flow),dbColumn=el('div','docker-db-column','',flow),db=el('div','docker-service','',dbColumn),volLink=el('span','docker-volume-link','↓ mounted data',dbColumn),volume=el('div','docker-service','',dbColumn),actions=el('div','row','',w),msg=el('p','msg','Stack is stopped. Start it to see the health dependency.',w),log=el('pre','docker-lab-log','Waiting for a simulated command…',w);let app='stopped',database='stopped',hasVolume=true,orders=3,timer=null;msg.setAttribute('aria-live','polite');log.setAttribute('aria-live','polite');
 const fill=(card,title,status,detail)=>{card.replaceChildren();el('b','',title,card);el('span','docker-status',status,card);el('small','',detail,card)};
 const paint=()=>{fill(browser,'🌍 Browser','READY','localhost:8000');fill(shop,'🛒 shop',app==='waiting'?'WAITING · DB HEALTH':app==='stopped'?'STOPPED':database==='healthy'?'HEALTHY · READY':'RUNNING · DB UNAVAILABLE','front + back networks');shop.className='docker-service '+(app==='running'&&database==='healthy'?'healthy':app==='waiting'?'starting':app==='running'?'warning':'');fill(db,'🗄️ db · Postgres',database.toUpperCase(),'private back network');db.className='docker-service '+(database==='healthy'?'healthy':database==='starting'?'starting':'');fill(volume,'💽 pgdata',hasVolume?'PERSISTENT · '+orders+' orders':'DELETED · 0 orders',hasVolume?'named volume survives container removal':'next start creates an empty volume');volume.className='docker-service '+(hasVolume?'healthy':'warning');shopArrow.classList.toggle('active',app==='running');dbArrow.classList.toggle('active',app==='running'&&database==='healthy');volLink.classList.toggle('active',hasVolume)};
 const note=text=>{msg.textContent=text;log.textContent=(log.textContent+'\n'+text).split('\n').slice(-6).join('\n')};
 const cancel=()=>{if(timer){clearTimeout(timer);timer=null}};
 const startDb=()=>{cancel();database='starting';paint();timer=setTimeout(()=>{timer=null;database='healthy';if(app==='waiting')app='running';paint();note('db is healthy. '+(app==='running'?'shop can serve requests.':'Database is ready; start the shop stack.'))},500)};
 const start=()=>{if(app==='running'&&database==='healthy'){note('The stack is already healthy.');return}if(!hasVolume){hasVolume=true;orders=0}if(app==='stopped')app=database==='healthy'?'running':'waiting';note(database==='healthy'?'docker compose up -d · db is healthy; shop is starting…':'docker compose up -d · waiting for the database health check…');paint();if(database!=='healthy')startDb()};
 const stopDatabase=()=>{cancel();if(database==='stopped'){note('The database is already stopped.');return}database='stopped';if(app==='waiting')app='stopped';paint();note('docker compose stop db · shop stays running, but requests needing data will fail. pgdata is untouched.')};
 const restartDatabase=()=>{if(database==='healthy'){note('db is already healthy.');return}note('Restarting db. The named volume remains attached…');startDb()};
 btn('▶ docker compose up -d',start,actions,'go');
 btn('GET /checkout',()=>{if(app!=='running'){note('Connection refused · the shop container is stopped.');return}if(database!=='healthy'){note('503 · shop is up, but db is unavailable. Existing orders remain in pgdata.');return}orders++;paint();note('200 OK · checkout saved. pgdata now contains '+orders+' sample orders.')},actions);
 btn('■ docker compose stop db',stopDatabase,actions);
 btn('↻ Restart database',restartDatabase,actions);
 btn('docker compose down',()=>{cancel();app='stopped';database='stopped';paint();note('Containers and networks removed. Named pgdata remains with '+orders+' sample orders.')},actions);
 btn('docker compose down -v',()=>{cancel();app='stopped';database='stopped';hasVolume=false;orders=0;paint();note('⚠️ Simulated data loss: -v removed pgdata. No real data or containers were touched.')},actions,'danger');
 btn('Reset lab',()=>{cancel();app='stopped';database='stopped';hasVolume=true;orders=3;paint();log.textContent='Simulation reset · pgdata has three sample orders.';msg.textContent='Stack is stopped. Start it to see the health dependency.'},actions);
 paint()},
sizes(w){el('b','','Why multi-stage and slim? Illustrative sizes, check yours with docker images',w);[['Full base image, build tools left in',100],['Slim base image',25],['Slim + multi-stage (ours)',18]].forEach(([n,p])=>{el('div','',n,w);el('div','bar','<u class="bar-fill"></u>',w).firstElementChild.style.width=p+'%'})},
arch(w){el('small','','Control plane',w);const a=el('div','row','',w);el('small','','Each worker node',w);const b=el('div','row','',w),m=el('p','msg','Tap a part.',w);
 [[a,'🚪 API server','The only front door. kubectl and every component talk to it.'],[a,'🧠 etcd','The cluster’s memory. Back it up.'],[a,'🗓️ Scheduler','Picks a node for each new Pod.'],[a,'🔁 Controllers','Compare wanted with actual, and fix the gap.'],[b,'🕵️ kubelet','Agent that starts Pods and reports health.'],[b,'📦 containerd','Actually runs the containers.'],[b,'🔀 kube-proxy','Routes Service traffic to Pods.'],[b,'🕸️ CNI plugin','Gives Pods addresses and enforces network rules.']].forEach(([p,n,t])=>btn(n,()=>{$$('button',w).forEach(x=>x.classList.remove('on'));m.textContent=t},p,'node'))},
cluster(w){let pods,id=0,want=3,down=false,ver=1,failNext=false;const c=el('div','row','',w),g=el('div','nodes3','',w),status=el('p','kube-status','',w),m=el('p','msg','Tap a Pod to kill it.',w);status.setAttribute('aria-live','polite');m.setAttribute('aria-live','polite');
 const mk=()=>({id:++id,v:ver,n:pick(),age:0,bad:failNext&&ver>1});function pick(){const nodes=down?[1,2]:[0,1,2];return nodes.sort((x,y)=>(pods||[]).filter(p=>p.n===x).length-(pods||[]).filter(p=>p.n===y).length)[0]}
 function reset(){pods=[];want=3;down=false;ver=1;failNext=false;for(let i=0;i<3;i++){const p=mk();p.age=2;pods.push(p)}}
 function draw(){g.innerHTML='';[0,1,2].forEach(n=>{const b=el('div','node'+(down&&n===0?' bad':''),'<b>🖥️ worker '+(n+1)+(down&&n===0?' (down)':'')+'</b><br>',g);pods.filter(p=>p.n===n).forEach(p=>{btn((p.bad?'🔴':p.age<2?'⏳':'🫛')+' v'+p.v+' #'+p.id,()=>{pods=pods.filter(q=>q!==p);m.textContent='Pod #'+p.id+' deleted. The controller will compare ready replicas with the target of '+want+'.';draw()},b,'pod'+(p.v>1?' v2':'')+(p.bad?' bad':'')+(p.age<2||p.bad?' new':''))})});const ready=pods.filter(p=>p.age>=2&&!p.bad),targetReady=ready.filter(p=>p.v===ver).length;status.textContent=ready.length+'/'+want+' Ready · rollout target v'+ver+' · '+targetReady+' target endpoint'+(targetReady===1?'':'s')}
 function tick(){pods.forEach(p=>{if(!p.bad)p.age++});const ready=pods.filter(p=>p.age>=2&&!p.bad),old=pods.find(p=>p.v!==ver);
  if(pods.length<want){pods.push(mk());m.textContent='Controller creates a replacement.'}
  else if(old&&pods.length===want){pods.push(mk());m.textContent='Rolling update: one surge Pod starts; old ready replicas stay available.'}
  else if(old&&old.bad){pods=pods.filter(p=>p!==old);m.textContent='Unready candidate removed. The previous release remains available.'}
  else if(old&&ready.length>want){pods=pods.filter(p=>p!==old);m.textContent='Replacement passed readiness; one old Pod can leave.'}
  else if(pods.length>want&&!old){pods.pop();m.textContent='Scaling down to the desired replica count.'}draw()}
 btn('Scale +1',()=>{want=Math.min(9,want+1)},c);btn('Scale −1',()=>{want=Math.max(1,want-1)},c);btn('Release v2',()=>{if(ver!==1){m.textContent='A v2 rollout is already active or complete. Reset before starting another release.';return}ver=2;m.textContent='v2 requested. The Service keeps only Ready Pods in its endpoints.'},c,'go');const failButton=btn('🧪 Fail next readiness probe',e=>{failNext=!failNext;e.currentTarget.textContent=failNext?'✅ Allow readiness':'🧪 Fail next readiness probe';e.currentTarget.setAttribute('aria-pressed',String(failNext));m.textContent=failNext?'The next v2 Pod will stay unready; v1 endpoints should remain available.':'New Pods can pass their readiness probe.'},c);failButton.setAttribute('aria-pressed','false');btn('↩️ Roll back to v1',()=>{if(ver===1){m.textContent='v1 is already the target release.';return}ver=1;failNext=false;failButton.textContent='🧪 Fail next readiness probe';failButton.setAttribute('aria-pressed','false');m.textContent='Rollback requested. v2 stays until replacement v1 Pods pass readiness.'},c);btn('Crash a node',()=>{down=true;pods=pods.filter(p=>p.n!==0);m.textContent='Worker 1 is gone. Controllers recreate missing Pods on surviving capacity (real node detection takes time).';draw()},c);btn('Reset',()=>{reset();failButton.textContent='🧪 Fail next readiness probe';failButton.setAttribute('aria-pressed','false');m.textContent='Tap a Pod to kill it.';draw()},c);reset();draw();alive(w,tick,1100)},
hpa(w){el('div','row','Shoppers per second <input type="range" min="10" max="1000" value="100" aria-label="Shoppers per second">',w);const s=$('input',w),o=el('div','','',w),m=el('p','msg','',w);
 const show=()=>{const t=+s.value,need=Math.ceil(t/(60*.65)),n=Math.max(3,Math.min(12,need));o.innerHTML='<span class="pod">🫛</span>'.repeat(n);m.textContent=t+'/s → '+n+' Pods (illustration: one Pod copes with 60/s, target 65%).'+(need>12?' ⚠️ maxReplicas reached: raise it or add nodes.':'')};s.oninput=show;show()},
tree(w){const T={'Pending':['No node can take it.','kubectl describe pod → look for “Insufficient cpu/memory” or a taint.','Lower requests or add a node.'],'ImagePullBackOff':['The image cannot be downloaded.','Check the name, tag and the ghcr-pull secret.','Fix the image line or recreate the secret.'],'CrashLoopBackOff':['It starts, then dies.','kubectl logs POD --previous','Fix the missing setting or bug, or roll back.'],'OOMKilled':['It used more memory than its limit.','kubectl describe pod → Last State.','Find the leak, or raise the limit with evidence.'],'Running but 0/1 Ready':['The readiness check fails.','curl /readyz; here it usually means the database is unreachable.','Check the Secret, NetworkPolicy and database firewall.']};
 const r=el('div','row','',w),o=el('div','timeline','',w);Object.entries(T).forEach(([k,v])=>btn(k,()=>{o.innerHTML=['Meaning','Look','Fix'].map((h,i)=>'<div><b>'+h+'</b>'+v[i]+'</div>').join('')},r))},
ocpRelease(w){const S=[['🌿','Git review','Protected branch and approved change'],['🧪','OpenShift Pipelines','Tests and reproducible build'],['🛡️','Scan + sign','Policy checks and image attestation'],['📦','Image registry','Immutable digest, retention and pull access'],['🔁','OpenShift GitOps','Reviewed desired state reconciled'],['🚀','Deployment rollout','Surge capacity and readiness gates'],['🔒','Route + TLS','Host, certificate and endpoint verified'],['📈','SLO monitoring','Error budget, alert owner and rollback']],board=el('div','ocp-release-flow','',w),controls=el('div','row','',w),msg=el('p','msg','Choose a gate to inject a failure, or run the complete release.',w),live=el('p','ocp-live','Production Route · v1 serving',w),log=el('pre','ocp-release-log','No release started. The current version remains live.',w);msg.setAttribute('aria-live','polite');log.setAttribute('aria-live','polite');let failure=-1,step=-1,running=false,version=1,history=[1],timer=null;const states=S.map(()=>''),nodes=S.map(([icon,title,detail],i)=>{const b=el('button','ocp-stage','',board);b.type='button';b.onclick=()=>{if(running)return;failure=failure===i?-1:i;paint();msg.textContent=failure<0?'No failure planted.':'Failure planted at '+title+'. The live release is not changed.'};return b});
 const paint=()=>nodes.forEach((b,i)=>{b.className='ocp-stage'+(states[i]==='done'?' done':states[i]==='running'?' running':states[i]==='failed'?' failed':failure===i?' fault':'');b.setAttribute('aria-pressed',String(failure===i));b.innerHTML='<span class="ocp-stage-icon">'+S[i][0]+'</span><b>'+S[i][1]+'</b><small>'+S[i][2]+'</small><em>'+(states[i]==='done'?'PASSED':states[i]==='running'?'RUNNING':states[i]==='failed'?'FAILED':failure===i?'FAIL HERE':'WAITING')+'</em>'});
 const stop=()=>{if(timer){clearInterval(timer);timer=null}running=false};
 btn('▶ Run release',()=>{if(running)return;states.fill('');step=0;running=true;states[0]='running';msg.textContent='Release v'+(version+1)+' is moving through the production gates…';log.textContent='Starting from reviewed source; the current Route keeps serving v'+version+'.';paint();timer=setInterval(()=>{if(failure===step){states[step]='failed';stop();paint();const text='🛑 '+S[step][1]+' failed. Keep production on v'+version+'; diagnose the gate before retrying.';msg.textContent=text;log.textContent=(log.textContent+'\n'+text).split('\n').slice(-6).join('\n');return}states[step]='done';step++;if(step===S.length){stop();version++;history.push(version);live.textContent='Production Route · v'+version+' serving';paint();const text='✅ Every gate passed. The same signed image digest is now live behind the Route.';msg.textContent=text;log.textContent=(log.textContent+'\n'+text).split('\n').slice(-6).join('\n');return}states[step]='running';paint();log.textContent=(log.textContent+'\n✓ '+S[step-1][1]).split('\n').slice(-6).join('\n')},420)},controls,'go');
 btn('↩️ Roll back to last release',()=>{stop();if(history.length>1)history.pop();version=history[history.length-1];live.textContent='Production Route · v'+version+' serving';states.fill('');step=-1;paint();const text='Rollback complete in the simulation. The Route serves the last known-good v'+version+' digest.';msg.textContent=text;log.textContent=(log.textContent+'\n'+text).split('\n').slice(-6).join('\n')},controls);
 btn('Reset drill',()=>{stop();failure=-1;step=-1;version=1;history.splice(0,history.length,1);states.fill('');live.textContent='Production Route · v1 serving';msg.textContent='Choose a gate to inject a failure, or run the complete release.';log.textContent='No release started. The current version remains live.';paint()},controls);paint()},
scope(w){const Q=[['The signed scope lists shop-staging, this week. You scan shop-staging today.',1,'Authorised target, inside the window.'],['While scanning you notice the payment company’s server and want to check it too.',0,'A third party is not yours to test. Report it and ask.'],['A friend says “test my site” in a chat, but someone else hosts it.',0,'Get written permission from the owner and check the host’s rules.'],['You test your own Juice Shop on a private lab network.',1,'Your own isolated lab is the right place to learn.']];let i=0,n=0;const q=el('h4','','',w),r=el('div','row','',w),m=el('p','msg','',w);
 const show=()=>q.textContent=(i%Q.length+1)+'. '+Q[i%Q.length][0];const ans=a=>{const x=Q[i%Q.length];m.textContent=(a===x[1]?'✅ ':'❌ ')+x[2];i++;show()};btn('🟢 Go ahead',()=>ans(1),r);btn('🔴 Stop',()=>ans(0),r);show()},
radar(w){const c=el('div','row','',w),o=el('div','','',w),m=el('p','msg','',w);const P=[[22,'ssh',1,'Expected. Keys only.'],[80,'http',1,'Expected. Redirects to HTTPS.'],[443,'https',1,'Expected. The shop.'],[5432,'postgresql',0,'Surprise! The database faces the network. Bind it to localhost and block the port.'],[8000,'gunicorn',0,'Surprise! Customers can skip Nginx. Bind to 127.0.0.1.'],[8080,'jenkins',0,'Surprise! Move Jenkins to a private network.']];
 btn('📡 Run scan (simulated)',()=>{o.innerHTML='';m.textContent='Scanning…';P.forEach(([p,n,ok,t],i)=>setTimeout(()=>{const d=el('div','row','',o);btn((ok?'🟢 ':'🔴 ')+p+'/tcp '+n,()=>m.textContent=t,d,'node '+(ok?'ok':'bad'));if(i===5)m.textContent='Tap each port. Three should not be there.'},350*i))},c,'go')},
flip(w){const g=el('div','flips','',w),R=[['A01 Broken access control','Check permission on the server for every request. Deny by default.','🔐'],['A02 Security misconfiguration','Harden defaults, remove samples, automate configuration.','⚙️'],['A03 Software supply chain failures','Pin versions, scan dependencies, protect CI secrets.','📦'],['A04 Cryptographic failures','Use modern TLS, strong password hashing and trusted crypto libraries.','🔒'],['A05 Injection','Use parameterized queries and safe APIs; never glue input into commands or SQL.','🧪'],['A06 Insecure design','Map trust boundaries and abuse cases before building.','🧩'],['A07 Authentication failures','Require MFA for privileged users; rate-limit logins and use proven auth libraries.','👤'],['A08 Software or data integrity failures','Verify signatures and never trust unverified updates or data.','🧾'],['A09 Logging and alerting failures','Log security events safely, alert owners and test response.','📡'],['A10 Mishandling exceptional conditions','Fail safely, handle errors and never leak stack traces or secrets.','🚨']];R.forEach(([a,b,icon])=>{const x=btn('',()=>{const active=!x.classList.contains('f');x.classList.toggle('f',active);x.setAttribute('aria-pressed',String(active));x.innerHTML=active?'<span class="risk-glyph" aria-hidden="true">🛡️</span><b>'+a+'</b><span class="risk-fix">'+b+'</span>':'<span class="risk-glyph" aria-hidden="true">'+icon+'</span><b>'+a+'</b><span class="risk-hint">Select to reveal a prevention</span>'},g,'risk-card');x.setAttribute('aria-pressed','false');x.innerHTML='<span class="risk-glyph" aria-hidden="true">'+icon+'</span><b>'+a+'</b><span class="risk-hint">Select to reveal a prevention</span>'})},
triage(w){const F=[['Actively exploited flaw on the public web server',1],['SQL injection on the checkout page',2],['Critical library flaw in an internal tool with no network access',3],['Missing Referrer-Policy header',4]];let next=1;const r=el('div','row','',w),m=el('p','msg','',w),c=el('div','row','',w);
 function show(){r.innerHTML='';next=1;m.textContent='';[2,0,3,1].forEach(i=>{const[t,n]=F[i];const b=btn(t,()=>{if(n===next){b.textContent=n+'. '+t;b.className='node ok';b.disabled=true;m.textContent=next===4?'🏆 Good order: exploited and exposed first, cosmetic last.':'✅ Next?';next++}else m.textContent='Something else is more urgent. Is it being exploited? Is it reachable? What does it cost us?'},r)})}btn('Reset',show,c);show()},
onion(w){const L=[['🔥 Firewall','Database port probe'],['🔑 Keys-only SSH','Password guessing'],['📦 Patching','Known flaw in old software'],['🧍 Non-root app','App bug tries to take the whole server'],['💽 Off-site backup','Ransomware locks the disk']],on=new Set;const r=el('div','row','Controls: ',w),a=el('div','row','Threats: ',w),m=el('p','msg','',w);
 L.forEach(([c,t],i)=>{btn(c,e=>{on.has(i)?on.delete(i):on.add(i);e.currentTarget.classList.toggle('go');m.textContent=on.size+' of 5 layers on.'},r);btn('⚡ '+t,()=>m.textContent=on.has(i)?'🛡️ Stopped or limited by '+c+'.':'💥 Gets through. Which layer is missing?',a)})},
report(w){const F={Title:'PostgreSQL reachable from the network',Severity:'High',Evidence:'nmap shows 5432/tcp open on the server',Impact:'Attackers can try to log in to the order database',Fix:'Listen on localhost only and block 5432 in the firewall',Owner:'Manish',Due:'2027-01-08'};const inputs={};Object.entries(F).forEach(([k,v])=>{const l=el('label','row','<b class="label-min-90">'+k+'</b>',w);const i=el('input','','',l);i.value=v;i.id='rep-'+k;i.style.flex='1';inputs[k]=i});
 const out=el('textarea','','',w);out.rows=8;out.style.width='100%';out.readOnly=true;out.setAttribute('aria-label','Finding text');const make=()=>out.value=Object.entries(inputs).map(([k,i])=>k+': '+i.value).join('\n')+'\nRetest: run the same check after the fix.';w.addEventListener('input',make);make();const r=el('div','row','',w);btn('Copy finding',e=>copy(out.value,e.currentTarget),r,'go')},
check(w){const key=w.dataset.l,items=w.textContent.split('|');w.textContent='';w.classList.add('check');const m=el('div','bar','<u></u>'),t=el('p','msg','');
 items.forEach((s,i)=>{const l=el('label','','',w),c=el('input','','',l);c.type='checkbox';c.checked=!!save.ck[key+i];el('span','',esc(s.trim()),l);c.onchange=()=>{save.ck[key+i]=c.checked;store();show()}});w.append(m,t);
 function show(){const n=$$('input:checked',w).length;m.firstChild.style.width=n/items.length*100+'%';t.textContent=n===items.length?'🚀 Gate open: ready to go live.':n+' of '+items.length+' proved'}show()}
};
function copy(text,b){const old=b.textContent,say=t=>{b.textContent=t;setTimeout(()=>b.textContent=old,1400)};try{navigator.clipboard.writeText(text).then(()=>say('Copied ✓'),()=>say('Select and copy'))}catch(e){say('Select and copy')}}
$$('[data-w]').forEach(w=>{w.classList.add('w');try{W[w.dataset.w](w)}catch(e){console.error(w.dataset.w,e);w.textContent='This activity could not start.'}});
$$('.code figcaption button').forEach(b=>b.onclick=()=>copy(b.closest('.code').querySelector('pre').textContent,b));
$$('.quiz').forEach(q=>$$('button',q).forEach(b=>b.onclick=()=>{const ok=b.dataset.ok==='1';b.classList.add(ok?'y':'n');$('.msg',q).textContent=ok?'🎉 Correct. '+(q.dataset.why||''):'🤔 Not yet. Try another.'}));
$$('.lib .ans').forEach(b=>b.onclick=()=>b.parentNode.lastElementChild.textContent=+b.dataset.ok?'🎉 Correct!':'🤔 Not yet, try the other one.');

const missions=$$('.mission'),views=$$('.view');
function xp(){const n=save.done.length;$('#xp').textContent='⚡ '+n*100+' XP · '+(['Newbie','Operator','Builder','Engineer','Expert'][Math.min(4,Math.floor(n/8))]);const completed=$('[data-map-complete]');if(completed)completed.textContent=String(n);
 missions.forEach(m=>{const d=save.done.includes(m.id);$$('.side a[href="#'+m.id+'"]').forEach(a=>a.classList.toggle('done',d));const b=$('.complete',m);b.textContent=d?'✅ Completed':'Mark complete +100 XP'});
 $$('.map a[data-t]').forEach(a=>{const list=missions.filter(m=>m.id.startsWith(a.dataset.t+'-')),k=list.filter(m=>save.done.includes(m.id)).length,bar=$('.bar',a),copy=$('.map-progress-copy',a),fill=$('u',a),total=list.length,pct=total?Math.round(k/total*100):0;if(fill)fill.style.width=pct+'%';if(copy)copy.textContent=k+' of '+total+' missions complete';if(bar){bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',a.querySelector('b').textContent+' mission completion');bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax',String(total));bar.setAttribute('aria-valuenow',String(k));bar.setAttribute('aria-valuetext',k+' of '+total+' missions complete')}})}
$$('.complete').forEach(b=>b.onclick=()=>{const id=b.closest('.mission').id,i=save.done.indexOf(id);i<0?save.done.push(id):save.done.splice(i,1);store();xp()});
function route(){let h=location.hash.slice(1)||'home';const m=missions.find(x=>x.id===h);let tab=m?h.split('-')[0]:h;const lib=h.startsWith('lib-')&&document.getElementById(h);if(lib)tab='library';if(!document.getElementById('v-'+tab))tab='home';
 views.forEach(v=>v.hidden=v.id!=='v-'+tab);$$('nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+tab?'page':'false'));
 const view=document.getElementById('v-'+tab),list=$$('.mission',view);if(list.length){const cur=m||list.find(x=>!save.done.includes(x.id))||list[0];list.forEach(x=>x.hidden=x!==cur);$$('.side a',view).forEach(a=>a.setAttribute('aria-current',a.hash==='#'+cur.id))}
 if(lib){lib.open=true;lib.scrollIntoView()}else scrollTo(0,0)}
addEventListener('hashchange',route);

const index=[...missions.map(m=>({id:m.id,t:$('h2',m).textContent,s:m.textContent.toLowerCase(),w:m.dataset.track})),...$$('.lib details').map(d=>({id:d.id,t:$('summary',d).textContent,s:d.textContent.toLowerCase(),w:'Library'}))];
const HINT=[[/502|bad gateway/,'502: the proxy cannot reach the app. Check: systemctl status novamart, then journalctl -u novamart -n 50.','linux-web'],[/permission denied/,'Check who you are (id) and the file’s owner and mode (ls -l). Avoid chmod 777.','linux-users'],[/no space left|disk full/,'Run df -h, then sudo du -xh /var | sort -h | tail. Also check df -i.','linux-incident'],[/imagepull|errimagepull/,'Check image name, tag and pull secret with kubectl describe pod.','k8s-debug'],[/crashloop|restart/,'Read the previous logs: kubectl logs POD --previous, or docker logs NAME.','k8s-debug'],[/pending/,'The scheduler cannot place the Pod. Read Events in kubectl describe pod.','k8s-debug'],[/conflict/,'git status lists the files. Edit them, remove the markers, git add, git commit.','git-conflict'],[/address already in use|port is already/,'Something holds the port: sudo ss -tulpn | grep :PORT.','linux-web'],[/connection refused/,'Nothing is listening on that address and port. Check the service and sudo ss -tulpn.','linux-web'],[/timed? ?out/,'A firewall or route is probably dropping traffic. Check ufw, cloud rules and NetworkPolicy.','linux-web']];
const q=$('#q'),out=$('#res');q.oninput=()=>{const v=q.value.trim().toLowerCase();out.innerHTML='';if(v.length<2)return;const h=HINT.find(x=>x[0].test(v));if(h)el('a','','🤖 <b>'+esc(h[1])+'</b><small>Open the matching mission</small>',out).href='#'+h[2];
 const words=v.split(/\s+/);const hit=index.filter(x=>words.every(k=>x.s.includes(k))).slice(0,7);hit.forEach(x=>el('a','','📘 '+esc(x.t)+'<small>'+x.w+'</small>',out).href='#'+x.id);if(!hit.length&&!h)el('p','','No lesson matches. Try fewer words, for example “nginx” or “rollback”.',out)};
$('#theme').onclick=()=>{const r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':!matchMedia('(prefers-color-scheme:light)').matches;r.dataset.theme=dark?'light':'dark'};
const cv=$('#net');if(cv){const x=cv.getContext('2d'),P=Array.from({length:46},()=>[Math.random(),Math.random(),(Math.random()-.5)/900,(Math.random()-.5)/900]),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const draw=()=>{if(cv.offsetParent){const W2=cv.width=cv.clientWidth,H=cv.height=cv.clientHeight,col=getComputedStyle(document.documentElement).getPropertyValue('--a');x.strokeStyle=x.fillStyle=col;P.forEach((p,i)=>{p[0]=(p[0]+p[2]+1)%1;p[1]=(p[1]+p[3]+1)%1;x.globalAlpha=.9;x.beginPath();x.arc(p[0]*W2,p[1]*H,2,0,7);x.fill();P.slice(i+1).forEach(o=>{const d=Math.hypot((p[0]-o[0])*W2,(p[1]-o[1])*H);if(d<120){x.globalAlpha=(1-d/120)*.5;x.beginPath();x.moveTo(p[0]*W2,p[1]*H);x.lineTo(o[0]*W2,o[1]*H);x.stroke()}})})}if(!still)requestAnimationFrame(draw)};draw()}
xp();route();
})();
;
(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,bar=document.getElementById('bar');
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.transform='scaleX('+(h.scrollTop/(h.scrollHeight-h.clientHeight||1))+')'},{passive:true});
if(still)return;
const sel='.map a,.pj,.cards>div,.steps>div';
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));document.querySelectorAll(sel).forEach(x=>{x.classList.add('rv');io.observe(x)})}
if(!matchMedia('(pointer:fine)').matches)return;
let last;
addEventListener('pointermove',e=>{
 const w=document.querySelector('.world');if(w){w.style.setProperty('--rx',(-18-(e.clientY/innerHeight-.5)*30)+'deg');w.style.setProperty('--ry',((e.clientX/innerWidth-.5)*50)+'deg')}
 const c=e.target.closest(sel);if(last&&last!==c)last.style.transform='';last=c;
 if(c){const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,k=Math.min(10,2400/r.width);c.style.transform=`perspective(700px) rotateX(${-y*k}deg) rotateY(${x*k}deg) translateY(-4px)`}
},{passive:true});
})();
;
(()=>{
const g=i=>document.getElementById(i),orb=g('orb'),p=g('jv'),j=g('jq'),out=g('jr'),mic=g('mic');
let lastHeard='';
const speak=text=>{
 if(!text||!window.speechSynthesis)return;
 const utterance=new SpeechSynthesisUtterance(text.replace(/🤖|📘/g,'').trim());
 const voices=speechSynthesis.getVoices();
 const preferred=[
  /David|Mark|Daniel|Alex|George|Guy|Ravi|Rishi|Arjun|Male/i,
  /en-IN|en-GB|en-US/i
 ];
 const voice=voices.find(v=>preferred[0].test(v.name))||voices.find(v=>/en-IN/i.test(v.lang)&&!preferred[0].test(v.name))||voices.find(v=>preferred[1].test(v.lang));
 if(voice)utterance.voice=voice;
 utterance.lang=voice?.lang||'en-IN';
 utterance.rate=.92;
 utterance.pitch=.82;
 utterance.volume=1;
 speechSynthesis.cancel();
 speechSynthesis.speak(utterance);
};
const respond=text=>{
 g('jm').textContent=(lastHeard?'I heard: "'+lastHeard+'". ':'')+text;
 speak(text);
};
const show=v=>{p.hidden=!v;orb.setAttribute('aria-expanded',v);if(v)j.focus()};
orb.onclick=()=>show(p.hidden);
addEventListener('keydown',e=>{if(e.key==='Escape')show(false)});
const ask=()=>{const q=g('q');q.value=j.value;q.dispatchEvent(new Event('input'));out.innerHTML=g('res').innerHTML};
const command=raw=>{
 const text=(raw||'').toLowerCase().replace(/^(hey\s+)?jarvis[, ]*/i,'').replace(/[?.!]$/,'').trim();
 const routes=[
  ['home',/\b(home|start|landing|top)\b/],
  ['nutanix',/\b(nutanix|ahv|prism)\b/],
  ['vm',/\b(vmware|virtualization|virtual machine|virtual machines)\b/],
  ['linux',/\b(linux|ubuntu|operating system|os)\b/],
  ['git',/\b(git|jenkins|cicd|ci cd|pipeline)\b/],
  ['docker',/\b(docker|container|containerization)\b/],
  ['k8s',/\b(kubernetes|k8s|cluster)\b/],
  ['ans',/\b(ansible|automation)\b/],
  ['ocp',/\b(openshift|ocp)\b/],
  ['lifecycle',/\b(satellite|capsule|suse multi-linux manager|suse manager|\bmlm\b|patch management)\b/],
  ['sec',/\b(security|vapt|vulnerability|security scan)\b/],
  ['library',/\b(library|lessons|documentation)\b/],
  ['about',/\b(about|profile|manish|projects)\b/]
 ];
 if(/\b(close|hide|exit)\b.*\b(assistant|jarvis|panel)\b|^(close|exit)$/.test(text)){respond('Closing the JARVIS panel.');show(false);return true}
 if(/\b(open|show)\b.*\b(menu|navigation)\b|^(open menu|show menu)$/.test(text)){const toggle=document.querySelector('.menu-toggle');if(toggle&&getComputedStyle(toggle).display!=='none'){toggle.click();respond('Opening the navigation menu.')}else respond('The navigation menu is already visible.');return true}
 if(/\b(close|hide)\b.*\b(menu|navigation)\b|^(close menu|hide menu)$/.test(text)){const shade=document.getElementById('menu-shade');if(shade&&!shade.hidden){shade.click();respond('Closing the navigation menu.')}else respond('The navigation menu is already closed.');return true}
 if(/\b(open|show|go to|navigate to|take me to)\b/.test(text)){
  for(const [hash,re] of routes){if(re.test(text)){const name={home:'the home page',nutanix:'Nutanix CE',vm:'VMware',linux:'Linux',git:'Git and CI/CD',docker:'Docker',k8s:'Kubernetes',ans:'Ansible',ocp:'OpenShift',lifecycle:'Linux fleet management',sec:'security',library:'the course library',about:'the About page'}[hash];location.hash=hash;respond('Opening '+name+'.');return true}}
 }
 if(/\b(scroll|move)\b.*\b(top|up)\b|^(top|start of page)$/.test(text)){scrollTo({top:0,behavior:'smooth'});respond('Moving to the top of the page.');return true}
 if(/\b(scroll|move)\b.*\b(bottom|down)\b|^(bottom|end of page)$/.test(text)){scrollTo({top:document.documentElement.scrollHeight,behavior:'smooth'});respond('Moving to the bottom of the page.');return true}
 if(/\b(pause|stop)\b.*\b(flow|animation|simulation|demo)\b|^(pause|stop)$/.test(text)){document.querySelectorAll('.fm .play').forEach(b=>{if(b.textContent.includes('Pause'))b.click()});respond('Pausing the animation.');return true}
 if(/\b(play|resume|start)\b.*\b(flow|animation|simulation|demo)\b|^resume$/.test(text)){document.querySelectorAll('.fm .play').forEach(b=>{if(b.textContent.includes('Play'))b.click()});respond('Resuming the animation.');return true}
 if(/\b(next|advance)\b.*\b(mission|lesson|screen|page)\b|^next$/.test(text)){const visible=document.querySelector('.view:not([hidden])');const link=visible?.querySelector('.pager a.go,.pager a[href*="-"]');if(link){link.click();respond('Moving to the next lesson.');}else respond('There is no next lesson on this page.');return true}
 if(/\b(previous|back|prev)\b.*\b(mission|lesson|screen|page)\b|^(previous|back|prev)$/.test(text)){const visible=document.querySelector('.view:not([hidden])');const links=[...visible?.querySelectorAll('.pager a')||[]];const link=links.find(a=>/previous|prev|back|home/i.test(a.textContent));if(link){link.click();respond('Moving to the previous lesson.');}else respond('There is no previous lesson on this page.');return true}
 if(/^(reload|refresh)( the)? page$/.test(text)){location.reload();return true}
 if(/\b(open|show)\b.*\b(jarvis|assistant)\b|^jarvis$/.test(text)){show(true);respond('I am ready. Ask a course question or say a command, such as "open Linux."');return true}
 return false;
};
j.oninput=()=>{const likelyCommand=/\b(open|show|go|navigate|take|scroll|move|top|bottom|pause|stop|play|resume|next|previous|back|close|hide|reload|refresh|menu|jarvis|home|linux|vmware|docker|kubernetes|openshift|ansible|security|library)\b/i.test(j.value);if(!likelyCommand)ask()};
j.onkeydown=e=>{if(e.key==='Enter'){lastHeard=j.value.trim();const handled=command(j.value);if(!handled){ask();g('jm').textContent='Searching the course for "'+lastHeard+'".'}}};
out.onclick=e=>{if(e.target.closest('a'))show(false)};
const R=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!R){mic.hidden=true;return}
mic.onclick=()=>{const r=new R();r.lang='en-IN';g('jm').textContent='Listening…';
r.onresult=e=>{
 const transcript=e.results[0][0].transcript.replace(/[?.!]$/,'').trim();
 j.value=transcript;
 lastHeard=transcript;
 const handled=command(transcript);
 if(!handled){
  ask();
  const a=out.querySelector('a,p');
  if(a){g('jm').textContent='I heard: "'+transcript+'". Here is a course result: '+a.textContent;speak('I found a course result. Please read the result shown on screen.')}
  else{g('jm').textContent='I heard: "'+transcript+'", but could not find a matching course lesson. Try Linux, Docker, or Kubernetes.';speak('I could not find a matching lesson. Try Linux, Docker, or Kubernetes.')}
 }
};
r.onerror=e=>{g('jm').textContent=e.error==='not-allowed'||e.error==='service-not-allowed'?'Microphone access is blocked. Allow microphone access in your browser settings, then try again.':e.error==='no-speech'?'I did not hear anything. Try speaking a little closer to the microphone.':'I could not hear that clearly. You can type your question instead.'};
r.onend=()=>{if(g('jm').textContent==='Listening…')g('jm').textContent=''};r.start()};
})();
;
(()=>{
const f=[...document.querySelectorAll('.fl')],t=document.querySelector('.tower'),b=document.querySelector('.bot'),orb=document.getElementById('orb');
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
let n=0;setInterval(()=>{const busy=t.matches(':hover')||t.contains(document.activeElement);f.forEach((x,i)=>x.classList.toggle('on',!busy&&i===n%f.length));n++},1300);
})();
;
(()=>{
const lines=['git push origin main → pipeline started','jenkins: unit tests passed','docker build -t novamart:v42 .','trivy: image scan finished','kubectl rollout status deploy/shop','rollout complete: 12/12 pods ready','nginx: GET /checkout 200','backup: database snapshot saved'];
const g=i=>document.getElementById(i),log=g('log'),pl=[...document.querySelectorAll('.ops polyline')],d=pl.map(()=>Array.from({length:25},()=>8+Math.random()*14));
const draw=()=>pl.forEach((p,i)=>p.setAttribute('points',d[i].map((v,x)=>x*5+','+v.toFixed(1)).join(' ')));
draw();if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
let n=0;setInterval(()=>{d.forEach(a=>{a.shift();a.push(6+Math.random()*18)});draw();g('m0').textContent=1150+Math.floor(Math.random()*200);g('m1').textContent=35+Math.floor(Math.random()*20)+'%';
g('m2').textContent=(11+Math.floor(Math.random()*2))+'/12';
g('m3').textContent=(62+Math.floor(Math.random()*14))+'%';
g('m4').textContent=(48+Math.floor(Math.random()*12))+'%';
g('m5').textContent=(.2+Math.random()*1.2).toFixed(1)+'%';
g('m6').textContent=290+Math.floor(Math.random()*70);
g('m7').textContent=(110+Math.floor(Math.random()*75))+' ms';
g('m8').textContent=(65+Math.floor(Math.random()*45))+' Mbps';
g('m9').textContent=Math.random()<.15?3:Math.random()<.25?1:2;
log.textContent=log.textContent.split('\n').concat('$ '+lines[n++%lines.length]).slice(-9).join('\n')},1500);
})();
;
document.querySelectorAll('.ask-chips button').forEach(b=>b.onclick=()=>{const q=document.getElementById('q');q.value=b.dataset.q;q.dispatchEvent(new Event('input'))});
;
(()=>{
 const menu=document.getElementById('main-menu'),toggle=document.querySelector('.menu-toggle'),shade=document.getElementById('menu-shade');
 const setOpen=open=>{
  menu.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
  shade.hidden=!open;
  document.body.style.overflow=open?'hidden':'';
 };
 toggle.addEventListener('click',()=>setOpen(!menu.classList.contains('open')));
 shade.addEventListener('click',()=>setOpen(false));
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
 menu.querySelectorAll('.menu-category').forEach(button=>{
  const group=button.closest('.menu-group');
  button.addEventListener('click',()=>{
   const open=!group.classList.contains('open');
   menu.querySelectorAll('.menu-group').forEach(g=>{g.classList.remove('open');g.querySelector('.menu-category').setAttribute('aria-expanded','false')});
   group.classList.toggle('open',open);
   button.setAttribute('aria-expanded',String(open));
  });
 });
 document.addEventListener('click',e=>{if(!e.target.closest('.menu-group'))menu.querySelectorAll('.menu-group').forEach(g=>{g.classList.remove('open');g.querySelector('.menu-category').setAttribute('aria-expanded','false')})});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false)});
})();
;
(()=>{
const IC={home:'M3 11 12 3l9 8M5 10v10h14V10M10 20v-6h4v6',linux:'M3 4h18v16H3zM7 9l3 3-3 3M13 15h4',git:'M6 8v8M8 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0M20 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0M18 10c0 5-7 3-11 6',docker:'M3 12h18c0 9-16 10-18 0M5 8h4v4H5zM9 8h4v4H9zM13 8h4v4h-4zM9 4h4v4H9z',k8s:'M12 2l8.7 5v10L12 22l-8.7-5V7zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8M12 2v6M12 16v6M3.3 7l5.2 3M15.5 14l5.2 3M3.3 17l5.2-3M15.5 10l5.2-3',sec:'M12 2l8 3v6c0 5-3 9-8 11-5-2-8-6-8-11V5zM8 12l3 3 5-6',library:'M4 4h5v16H4zM9 4h5v16H9zM15 5l4-1 3 15-4 1z',vm:'M3 4h18v12H3zM8 20h8M12 16v4M7 8h4v4H7zM13 8h4v4h-4z',nutanix:'M12 2l8.7 5v10L12 22l-8.7-5V7zM6 9l6-3 6 3v6l-6 3-6-3zM12 6v12M6 9l6 3 6-3',ans:'M5 20L12 4l7 16M8 14h8',ocp:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8',about:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21c1-9 15-9 16 0'};
IC.lifecycle='M3 4h18v6H3zM3 14h18v6H3zM7 7h1v1H7zM11 7h1v1h-1zM7 17h1v1H7zM11 17h1v1h-1zM16 7h2v2h-2zM16 16h2v2h-2z';
const svg=k=>'<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="'+(IC[k]||IC[k.split('-')[0]]||IC.home)+'"/></svg></span>';
const lead=/^\s*[^\p{L}\p{N}]+/u;
const swap=(el,k)=>{const t=[...el.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(t)t.textContent=t.textContent.replace(lead,'');el.insertAdjacentHTML('afterbegin',svg(k))};
document.querySelectorAll('nav a').forEach(a=>swap(a,a.hash.slice(1)));
const W5=['vm','linux','git','docker','k8s','ans','ocp','sec'];
document.querySelectorAll('.steps>div>i').forEach((x,i)=>{if(x.closest('#v-home'))x.innerHTML=svg(W5[i])});
document.querySelectorAll('.map>a>i').forEach(x=>x.innerHTML=svg(x.parentNode.hash.slice(1)));
document.querySelectorAll('.mission h2:first-of-type').forEach(h=>swap(h,h.closest('.view').id.slice(2)));

const c=document.getElementById('bg'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const COL={home:'#5ee7ff',nutanix:'#53e0c2',linux:'#4d9dff',git:'#3fe0a0',docker:'#29d3f0',k8s:'#a48bff',sec:'#ff6f9c',library:'#ffc457',about:'#5ee7ff'};
let W,H,key,dots=[],chips=[],raf,drag,mx=-999,my=-999;const R=Math.random;
const body=(x,y,o)=>{const a=R()*6.28,v=.3+R()*.5,vx=Math.cos(a)*v,vy=Math.sin(a)*v;return Object.assign({x,y,vx,vy,v},o)};
const cubes=[...document.querySelectorAll('#cubes .q')].map((el,i)=>{el.style.cssText+=';left:0;top:0;right:auto;animation:none';return body((i%2?.9:.07)*innerWidth,(.15+i*.17)*innerHeight,{el})});
function build(){
 const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
 const h=location.hash.slice(1).split('-')[0];key=COL[h]?h:h==='lib'?'library':'home';
 dots=Array.from({length:Math.min(60,W*H/22000|0)},()=>body(R()*W,R()*H,{}));
 chips=Array.from({length:Math.min(12,W/110|0)},(_,i)=>body(R()*W,R()*H,{s:18+R()*18,k:i%3&&key!=='home'?key:W5[i%5]}));
}
function move(p){
 if(p===drag){p.x=mx;p.y=my;return}
 const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<100&&d>1&&!drag){p.vx+=dx/d*.08;p.vy+=dy/d*.08}
 const sp=Math.hypot(p.vx,p.vy);if(sp>p.v){p.vx*=.97;p.vy*=.97}
 p.x+=p.vx;p.y+=p.vy;
 if(p.x<0||p.x>W){p.vx*=-1;p.x=Math.max(0,Math.min(W,p.x))}
 if(p.y<0||p.y>H){p.vy*=-1;p.y=Math.max(0,Math.min(H,p.y))}
}
function draw(){
 const col=COL[key];x.clearRect(0,0,W,H);x.strokeStyle=x.fillStyle=col;x.lineWidth=1.2;
 dots.forEach((p,i)=>{if(!still)move(p);x.globalAlpha=.45;x.beginPath();x.arc(p.x,p.y,2,0,7);x.fill();
  for(let n=i+1;n<dots.length;n++){const q=dots[n],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<140){x.globalAlpha=(1-d/140)*.3;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});
 chips.forEach(o=>{if(!still)move(o);x.save();x.translate(o.x,o.y);x.globalAlpha=.3;
  x.beginPath();for(let i=0;i<7;i++){const a=i*Math.PI/3;x.lineTo(Math.cos(a)*o.s*1.25,Math.sin(a)*o.s*1.25)}x.stroke();
  x.globalAlpha=.5;x.scale(o.s/14,o.s/14);x.translate(-12,-12);x.lineWidth=14/o.s*1.4;x.stroke(new Path2D(IC[o.k]));x.restore()});
 cubes.forEach(q=>{if(!still)move(q);q.el.style.translate=(q.x-37)+'px '+(q.y-37)+'px'});
 x.globalAlpha=1}
const busy='a,button,input,textarea,select,label,summary,pre,header,#jv,.mission,.pj,.ask,.ops,.tower,.cards>div,.steps>div,.map,details';
function scatter(px,py){[...dots,...chips,...cubes].forEach(p=>{const dx=p.x-px,dy=p.y-py,d=Math.hypot(dx,dy)||1,f=4+2600/(d+150);p.vx=dx/d*f;p.vy=dy/d*f})}
let sx,sy;
if(!still){
 addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;if(e.target.closest(busy))return;mx=sx;my=sy;
  drag=[...cubes,...chips].find(o=>Math.hypot(o.x-mx,o.y-my)<55);if(drag)e.preventDefault()});
 addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
 addEventListener('pointerup',e=>{const tap=Math.hypot(e.clientX-sx,e.clientY-sy)<8;
  if(drag){drag.vx=e.movementX*.3;drag.vy=e.movementY*.3}drag=null;
  if(tap&&!e.target.closest(busy))scatter(e.clientX,e.clientY);
  if(e.pointerType!=='mouse'){mx=my=-999}});
 addEventListener('pointercancel',()=>{drag=null;mx=my=-999});
}
function start(){cancelAnimationFrame(raf);build();if(still){draw();return}const loop=()=>{draw();raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
addEventListener('hashchange',start);let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;start()}});
start();
})();
;
(()=>{
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const io=new IntersectionObserver(es=>{let n=0;es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);el.style.animationDelay=Math.min(n++,8)*.08+'s';el.classList.add('rise');el.addEventListener('animationend',()=>{el.classList.remove('rise');el.style.animationDelay=''},{once:true});
 const b=el.matches('.about .cards>div')&&el.querySelector('b'),m=b&&b.textContent.match(/^([\d,]+)(.*)/);
 if(m){const end=+m[1].replace(/,/g,''),t0=performance.now(),run=t=>{const k=Math.min(1,(t-t0)/1400);b.textContent=Math.round(end*k).toLocaleString('en-US')+m[2];if(k<1)requestAnimationFrame(run)};requestAnimationFrame(run)}})});
const watch=()=>document.querySelectorAll('.mission>*,#v-library details,#v-library h2,.about h2,.about .cards>div,.pj,.ask').forEach(x=>io.observe(x));
watch();addEventListener('hashchange',()=>setTimeout(watch,0));
let n=0;setInterval(()=>{n++;document.querySelectorAll('.steps,.cards,.map').forEach(g=>{if(!g.offsetParent)return;const busy=g.matches(':hover');[...g.children].forEach((c,i)=>c.classList.toggle('lit',!busy&&i===n%g.children.length))})},1100);
let last;addEventListener('pointermove',e=>{const c=e.target.closest('.cards>div,.steps>div,#v-library details,.side,.vs>div');if(last&&last!==c)last.classList.remove('glow');last=c;if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px');c.classList.add('glow')}},{passive:true});
})();
;
(()=>{
const F={
home:['#5ee7ff','From code to customer',['⌨️|Code|A developer changes the shop on a laptop.','⑂|Git|The change is committed and pushed so it can be reviewed.','⚙️|Pipeline|Jenkins tests the change and builds it.','▣|Container|The app and its libraries are packaged as an image.','⎈|Cluster|Kubernetes runs several copies and replaces failed ones.','◉|Customer|A shopper gets the new version.']],
linux:['#4d9dff','How a web request travels on Linux',['🌍|Browser|A customer opens the shop.','🧱|Firewall|Only the allowed ports get through.','🚪|NGINX|The web server receives the request and passes it on.','⚙️|Service|systemd keeps the shop application running.','💾|Data|The app reads and saves data, which you back up.']],
git:['#3fe0a0','From code change to safe release',['✍️|Branch|Work on a short-lived feature branch.','☁️|Push|Push the commit and let the webhook start Jenkins.','🔀|Pull request|Open a review; keep main protected.','👥|Review|A teammate checks the diff and risk.','✅|CI checks|Lint, tests, dependency and secret checks must pass.','📦|Build once|Build an artifact from the reviewed commit.','🛡️|Scan|Scan the image and record its SBOM.','🏷️|Publish|Publish a commit-tagged artifact to the registry.','🎭|Staging|Deploy that artifact to an isolated staging environment.','🧪|Verify|Run smoke, integration and readiness checks.','✋|Approve|A named owner approves the production change.','🚀|Promote|Release the same artifact progressively; do not rebuild.','📈|Observe|Compare latency, errors and availability with SLOs.','↩️|Recover|Pause, roll back or roll forward and record the outcome.']],
docker:['#29d3f0','From Dockerfile to running container',['📝|Dockerfile|The recipe for the image.','🧱|Build|docker build turns the recipe into layers.','📦|Image|A fixed, shareable package.','🗄️|Registry|docker push stores it for other hosts.','🐳|Run|docker run starts a container from the image.','🐝|Swarm|A service keeps copies running across hosts.']],
k8s:['#a48bff','From reviewed workload to observable service',['📄|Manifest|Declare replicas, resources and probes; review changes in Git.','🚪|API server|Authenticate, authorize and validate admission policy.','🧠|etcd|Store desired state; protect and test control-plane backups.','🗓️|Scheduler|Place Pods using requests, topology and disruption budgets.','🧑‍🔧|Kubelet|Start containers and report startup, readiness and liveness probes.','🚏|Service|Send traffic only to Ready EndpointSlices.','📈|Autoscale|HPA reacts to measured metrics; verify node capacity too.','🔔|Observe|SLO alerts page an owner; roll back an unhealthy revision.']],
ocp:['#ee3d38','From reviewed change to OpenShift release',['🌿|Git review|Protect the main branch and approve the change.','🧪|Pipelines|Test and build with OpenShift Pipelines when installed.','🛡️|Sign image|Scan, attest and record the immutable image digest.','📦|Registry|Push to a governed internal or approved registry.','🔁|GitOps sync|Reconcile reviewed manifests into the target project.','🚀|Rollout|Wait for readiness and preserve healthy capacity.','🔒|Route + TLS|Publish only the intended host with valid certificates.','📈|Observe|Alert an owner; stop or roll back on bad signals.']],
sec:['#ff6f9c','The VAPT cycle',['📝|Scope|Get written permission with targets and dates.','🔭|Discover|List what is exposed.','🧪|Assess|Scan for weaknesses.','🎯|Validate|Safely confirm which findings are real.','📊|Report|Rank findings by risk.','🔧|Fix|Patch or harden.','🔁|Retest|Prove the fix worked.']],
library:['#ffc457','How to learn each lesson',['📖|Read|Understand the idea first.','⌨️|Practise|Type the commands in a lab.','💥|Break|Cause a fault on purpose, in the lab only.','🔍|Fix|Read the logs and repair it.','🔂|Repeat|Rebuild it without notes.']]};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const flowIcon=(label,fallback)=>{
 const icons={
  'Code':'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="8" width="34" height="26" rx="4" class="solid"/><path d="M7 29h34M15 38h18M21 34l-2 4M27 34l2 4"/><path d="m19 17-5 5 5 5M29 17l5 5-5 5"/></svg>',
  'Git':'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="13" cy="12" r="4" class="solid"/><circle cx="35" cy="12" r="4" class="solid"/><circle cx="24" cy="36" r="4" class="solid"/><path d="M13 16v10c0 6 11 6 11 6M35 16v5c0 5-11 5-11 11M24 32V22"/></svg>',
  'Pipeline':'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="24" width="38" height="18" rx="3" class="solid"/><path d="M10 24v-8h8v8M22 24V10h8v14M34 24v-5h6v5M10 34h28M16 24v18M32 24v18"/></svg>',
  'Container':'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 18h32l-5 20H13z" class="solid"/><path d="M13 18l5-8h13l5 8M18 18v20M30 18v20M13 27h22M13 34h22"/><circle cx="21" cy="23" r="1.5"/><circle cx="27" cy="23" r="1.5"/></svg>',
  'Cluster':'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="10" class="solid"/><circle cx="24" cy="24" r="3"/><circle cx="24" cy="7" r="3" class="solid"/><circle cx="39" cy="16" r="3" class="solid"/><circle cx="39" cy="32" r="3" class="solid"/><circle cx="24" cy="41" r="3" class="solid"/><circle cx="9" cy="32" r="3" class="solid"/><circle cx="9" cy="16" r="3" class="solid"/><path d="M24 10v4M36 18l-5 3M36 30l-5-3M24 38v-4M12 30l5-3M12 18l5 3"/></svg>',
  'Customer':'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="13" r="7" class="solid"/><path d="M12 39c1-9 6-14 12-14s11 5 12 14z" class="solid"/><path d="M8 39h32M8 39l3-9M40 39l-3-9"/></svg>'
 };
 return icons[label]||fallback;
};
for(const [id,[k,title,steps]] of Object.entries(F)){
 const view=document.getElementById('v-'+id);if(!view)continue;
 const d=steps.map(t=>t.split('|')),el=document.createElement('div');el.className='fm';el.style.setProperty('--k',k);
 el.innerHTML='<h2>'+title+'</h2><div class="row">'+d.map(x=>'<button type="button"><i aria-hidden="true">'+flowIcon(x[1],'<span>'+x[0]+'</span>')+'</i>'+x[1]+'</button>').join('')+'</div><div class="track2"><u></u></div><p></p><button type="button" class="btn play"></button>';
 const bs=[...el.querySelectorAll('.row button')],p=el.querySelector('p'),u=el.querySelector('u'),play=el.querySelector('.play');let n=0,on=!still;
 const show=i=>{n=i;bs.forEach((b,x)=>{b.classList.toggle('on',x===i);b.classList.toggle('done',x<i);b.setAttribute('aria-pressed',x===i)});p.textContent=(i+1)+'. '+d[i][2];u.style.width=(i+1)/d.length*100+'%'};
 const label=()=>play.textContent=on?'⏸ Pause':'▶ Play flow';
 bs.forEach((b,i)=>b.onclick=()=>{on=false;label();show(i)});play.onclick=()=>{on=!on;label()};
 show(0);label();setInterval(()=>{if(on&&el.offsetParent&&!el.matches(':hover'))show((n+1)%d.length)},id==='git'?700:1500);
 if(id==='home')view.querySelector('.hero').after(el);else view.prepend(el);
}
})();
;
(()=>{
const C={
linux:['#4d9dff','Linux HA cluster (Pacemaker)',['node1','node2'],[
['Normal','node1 holds the virtual IP and NGINX. node2 watches through Corosync.',['🌐🚪','👀'],[]],
['Node fails','node1 stops answering. The cluster notices the missed heartbeat.',['❓','👀'],[0]],
['Fencing','Fencing powers off node1, so it cannot write at the same time as node2.',['⛔','🔒'],[0]],
['Failover','Pacemaker starts the virtual IP and NGINX on node2. Users use the same address.',['⛔','🌐🚪'],[0]],
['Recovery','node1 returns as standby. Placement rules decide whether the service moves back.',['👀','🌐🚪'],[]]]],
docker:['#29d3f0','Docker Swarm cluster',['manager1','manager2','manager3','worker1','worker2'],[
['Join','Managers agree on the cluster state using Raft. Workers join them.',['👑','🤝','🤝','',''],[]],
['Deploy','The leader schedules three replicas. Managers can run tasks too.',['👑','🐳','','🐳','🐳'],[]],
['Worker fails','worker2 is lost, so its task is no longer running.',['👑','🐳','','🐳','❓'],[4]],
['Self-heal','The swarm starts a replacement task on a healthy node.',['👑','🐳','🐳','🐳',''],[4]],
['Leader fails','Two of three managers remain, a majority, so they elect a new leader.',['','👑🐳','🐳','🐳',''],[0,4]]]],
k8s:['#a48bff','Kubernetes cluster',['control plane','worker1','worker2','worker3'],[
['Desired state','You ask for three replicas. The API server stores this in etcd.',['🚪🧠','','',''],[]],
['Schedule','The scheduler picks a node for each Pod and each kubelet starts it.',['🗓️','📦','📦','📦'],[]],
['Node fails','worker3 stops reporting and is marked NotReady.',['👀','📦','📦','❓'],[3]],
['Self-heal','After a timeout the Pod is evicted and a replacement runs elsewhere.',['🔁','📦📦','📦',''],[3]],
['Node returns','worker3 is Ready again. Running Pods do not move back by themselves.',['✅','📦📦','📦',''],[]]]]};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
for(const [id,[k,title,names,steps]] of Object.entries(C)){
 const view=document.getElementById('v-'+id);if(!view)continue;
 const el=document.createElement('div');el.className='cl3';el.style.setProperty('--k',k);el.style.setProperty('--n',names.length);
 el.innerHTML='<h2>3D model: '+title+'</h2><div class="stage"><div class="floor"><div class="src">'+(id==='k8s'?'⌨️ kubectl and users':'👥 Users')+'</div><svg class="cab" viewBox="0 0 100 100" preserveAspectRatio="none">'+names.map((n,i)=>'<path d="M50 14C50 34 '+(i+.5)/names.length*100+' 26 '+(i+.5)/names.length*100+' 47"/>').join('')+'</svg>'+names.map((n,i)=>'<div class="nd"><em></em><b class="l"></b><b class="r"></b><span>'+n+'<i></i></span></div>').join('')+'</div></div><div class="row">'+steps.map(t=>'<button type="button" class="btn">'+t[0]+'</button>').join('')+'<button type="button" class="btn play"></button></div><div class="say"><strong></strong><p></p><p class="why"></p></div><small>Green line: in service. Red dashed: lost. Steps advance automatically; tap a step to stop on it.</small>';
 const nd=[...el.querySelectorAll('.nd')],bs=[...el.querySelectorAll('.row button:not(.play)')],play=el.querySelector('.play'),stage=el.querySelector('.stage'),floor=el.querySelector('.floor');nd.forEach((node,i)=>{node.style.left=((i+.5)/names.length*100)+'%'});
 let n=0,on=!still,x0=null,r=-20;
 const W={linux:['One owner of the service avoids two nodes writing the same data.','Heartbeats are how members know a peer is alive.','Silence does not prove a node is off. Fencing makes sure of it.','Clients keep using one address, so nothing changes for them.','Moving a service causes a short interruption, so failback is a choice.'],docker:['Raft needs a majority of managers to agree.','Replicas on different nodes mean one loss does not stop the shop.','The swarm compares running tasks with the number you asked for.','Desired state is restored without you typing a command.','With three managers you can lose one. Losing two stops changes.'],k8s:['You describe the result and controllers work towards it.','The scheduler chooses nodes by available resources and rules.','Missed status reports are the signal of trouble.','A Deployment replaces Pods rather than repairing them.','Balance is restored by later rollouts or scaling.']};
 const path=[...el.querySelectorAll('.cab path')];
 const show=i=>{n=i;const [name,text,load,down]=steps[i];el.querySelector('strong').textContent='Step '+(i+1)+' of '+steps.length+': '+name;el.querySelector('.why').textContent='Why it matters: '+W[id][i];path.forEach((p,x)=>{p.classList.toggle('cut',down.includes(x));p.classList.toggle('idle',!down.includes(x)&&!load[x])});nd.forEach((d,x)=>{d.querySelector('i').textContent=load[x];d.classList.toggle('down',down.includes(x))});bs.forEach((b,x)=>b.classList.toggle('on',x===i));el.querySelector('.say p').textContent=text};
 const label=()=>play.textContent=on?'⏸ Pause':'▶ Play';
 bs.forEach((b,i)=>b.onclick=()=>{on=false;label();show(i)});play.onclick=()=>{on=!on;label()};
 show(0);label();setInterval(()=>{if(on&&el.offsetParent)show((n+1)%steps.length)},1100);
 const t=document.getElementById({linux:'linux-pacemaker',docker:'docker-swarm',k8s:'k8s-brain'}[id]),at=t&&(t.querySelector(':scope>p')||t.querySelector('h2'));at?at.after(el):view.prepend(el);
}
})();
;
const IM=[[/vcenter|installer/i,'🎛️'],[/datastore|array|vsan|boot disk|vm disk/i,'💾'],[/switch|nic|path|port group/i,'🔀'],[/snapshot/i,'📸'],[/^vm|^web|new vm|template/i,'💻'],[/esxi|host|physical/i,'🖥️'],[/iso/i,'💿'],[/ntp/i,'⏱️'],[/key|secret|vault|oauth|ldap/i,'🔐'],[/db|etcd|disk|volume|storage|registry|backup|copy/i,'🗄️'],[/pod|image|boot|venv/i,'📦'],[/control|worker|web\d|node|server/i,'🖥️'],[/user|admin|developer|viewer|on-call|browser/i,'👤'],[/route|service|dns|balancer|router|network/i,'🌐'],[/security|scc|admission|scan/i,'🛡️'],[/git|pipeline|build/i,'🔀'],[/playbook|config|template|yml|inventory|_vars/i,'📄'],[/prometheus|monitor|alert|console|fact|capacity/i,'📊']],ic=n=>(IM.find(x=>x[0].test(n))||[0,'⚙️'])[1];
let infraArtId=0;
const infraArt=n=>{
 const uid='infra-art-'+infraArtId++;
 const kind=/^vm\b|virtual|web\d|template/i.test(n)?'vm':/esxi|ahv|hypervisor|cvm/i.test(n)?'hypervisor':/security|firewall|key|secret|vault|cert|scan|admission|scc|mfa/i.test(n)?'security':/network|switch|nic|path|port|router|dns|ntp|balancer|vlan|route/i.test(n)?'network':/datastore|array|vsan|disk|volume|storage|backup|snapshot|registry|etcd|database|postgres|db\b/i.test(n)?'storage':/vcenter|installer|management|prism|control plane/i.test(n)?'control':/physical|server|control|worker|node|host|iso|boot/i.test(n)?'server':/user|admin|developer|viewer|on-call|browser|client/i.test(n)?'user':'component';
 const icons={
  server:'<path d="m35 24 12-10h61L96 24Z" fill="url(#'+uid+'-top)"/><path d="M96 24 108 14v70L96 94Z" fill="url(#'+uid+'-side)"/><rect x="35" y="24" width="61" height="70" rx="5" fill="url(#'+uid+'-front)"/><g fill="#081526" stroke="#76eaff" stroke-opacity=".55"><rect x="43" y="32" width="45" height="15" rx="3"/><rect x="43" y="51" width="45" height="15" rx="3"/><rect x="43" y="70" width="45" height="15" rx="3"/></g><path d="M49 38h20M49 57h20M49 76h20" stroke="#a8f8ff" stroke-width="2" stroke-linecap="round"/><g fill="#5af0c5"><circle cx="80" cy="39" r="2"/><circle cx="80" cy="58" r="2"/><circle cx="80" cy="77" r="2"/></g>',
  vm:'<path d="m33 30 11-9h70l-11 9Z" fill="url(#'+uid+'-top)"/><path d="m103 30 11-9v49l-11 9Z" fill="url(#'+uid+'-side)"/><rect x="33" y="30" width="70" height="49" rx="5" fill="url(#'+uid+'-front)" stroke="#9defff"/><rect x="41" y="38" width="54" height="32" rx="3" fill="url(#'+uid+'-screen)"/><path d="M48 46h23m-23 7h39m-39 7h28" stroke="#e6fdff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/><path d="m59 80-5 9h29l-5-9" fill="url(#'+uid+'-side)"/><path d="M49 91h40" stroke="#90eaff" stroke-width="3" stroke-linecap="round"/><circle cx="86" cy="34" r="2" fill="#64f2c4"/>',
  hypervisor:'<path d="m33 75 37-19 38 19-38 20Z" fill="url(#'+uid+'-side)" stroke="#a7fbff"/><path d="m33 64 37-19 38 19-38 20Z" fill="url(#'+uid+'-top)" stroke="#a7fbff"/><path d="m42 52 28-15 29 15-29 15Z" fill="url(#'+uid+'-front)" stroke="#c4b8ff"/><path d="m58 43 12-7 13 7-13 8Z" fill="url(#'+uid+'-screen)" stroke="#c9faff"/><path d="M70 51v14m-27 0 27 14 29-14" fill="none" stroke="#b4f6ff" stroke-width="2"/>',
  storage:'<path d="m34 35 36-19 37 19-37 20Z" fill="url(#'+uid+'-top)" stroke="#a7fbff"/><path d="M34 35v44l36 21V55Z" fill="url(#'+uid+'-front)" stroke="#a7fbff"/><path d="M70 55v45l37-21V35Z" fill="url(#'+uid+'-side)" stroke="#a7fbff"/><path d="m41 42 29-15 29 15-29 16Z" fill="none" stroke="#b5f8ff"/><path d="m41 55 29-15 29 15-29 16Z" fill="none" stroke="#b5f8ff"/><path d="m41 68 29-15 29 15-29 16Z" fill="none" stroke="#b5f8ff"/>',
  network:'<path d="m25 42 15-12h78l-15 12Z" fill="url(#'+uid+'-top)" stroke="#b1f7ff"/><path d="m103 42 15-12v34l-15 12Z" fill="url(#'+uid+'-side)" stroke="#83e9ff"/><path d="M25 42h78v34H25Z" fill="url(#'+uid+'-front)" stroke="#83e9ff"/><path d="M36 51h55" stroke="#d7faff" stroke-width="2"/><g fill="#081526" stroke="#a7fbff"><rect x="36" y="59" width="8" height="8" rx="1"/><rect x="49" y="59" width="8" height="8" rx="1"/><rect x="62" y="59" width="8" height="8" rx="1"/><rect x="75" y="59" width="8" height="8" rx="1"/></g><g fill="#5af0c5"><circle cx="91" cy="63" r="2"/><circle cx="98" cy="63" r="2"/></g>',
  security:'<path d="m70 14 37 14v25c0 24-16 40-37 52-21-12-37-28-37-52V28Z" fill="url(#'+uid+'-front)" stroke="#c6b8ff" stroke-width="2"/><path d="m70 22 28 10v20c0 18-11 31-28 42-17-11-28-24-28-42V32Z" fill="url(#'+uid+'-side)" opacity=".78"/><rect x="56" y="50" width="28" height="22" rx="5" fill="#101a36" stroke="#c5faff" stroke-width="2"/><path d="M61 50v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#c5faff" stroke-width="3"/><circle cx="70" cy="60" r="3" fill="#55efff"/><path d="M70 63v4" stroke="#55efff" stroke-width="2"/>',
  user:'<circle cx="70" cy="39" r="21" fill="url(#'+uid+'-screen)" stroke="#b5f8ff" stroke-width="2"/><path d="M32 96c3-21 17-34 38-34s35 13 38 34Z" fill="url(#'+uid+'-front)" stroke="#a7fbff" stroke-width="2"/><path d="M49 72 70 89l21-17" fill="none" stroke="#d9fbff" stroke-width="2" opacity=".8"/>',
  control:'<path d="m30 78 40-22 40 22-40 22Z" fill="url(#'+uid+'-side)" stroke="#a7fbff"/><path d="m30 64 40-22 40 22-40 22Z" fill="url(#'+uid+'-top)" stroke="#a7fbff"/><path d="m47 46 23-13 23 13-23 13Z" fill="url(#'+uid+'-screen)" stroke="#c5faff"/><circle cx="70" cy="46" r="8" fill="#101a36" stroke="#d4fbff" stroke-width="2"/><path d="M70 54v21M52 66h36M57 75h26" stroke="#b2f7ff" stroke-width="2"/>',
  component:'<path d="m29 43 41-22 41 22-41 23Z" fill="url(#'+uid+'-top)" stroke="#c2faff"/><path d="M29 43v40l41 23V66Z" fill="url(#'+uid+'-front)" stroke="#9befff"/><path d="M70 66v40l41-23V43Z" fill="url(#'+uid+'-side)" stroke="#9befff"/><path d="m47 46 23-12 23 12-23 13Z" fill="url(#'+uid+'-screen)" stroke="#d1fbff"/><path d="M70 59v22" stroke="#c0faff" stroke-width="2"/>'
 };
 return '<svg class="infra-art" viewBox="0 0 140 120" aria-hidden="true" focusable="false"><defs><linearGradient id="'+uid+'-front" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#2cc9df"/><stop offset=".52" stop-color="#3869dc"/><stop offset="1" stop-color="#704bd1"/></linearGradient><linearGradient id="'+uid+'-side" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#2486a1"/><stop offset="1" stop-color="#322a72"/></linearGradient><linearGradient id="'+uid+'-top" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#83f4fa"/><stop offset="1" stop-color="#6f78ed"/></linearGradient><linearGradient id="'+uid+'-screen" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#50e5ef"/><stop offset=".55" stop-color="#657dff"/><stop offset="1" stop-color="#bb70ff"/></linearGradient></defs><ellipse cx="70" cy="106" rx="47" ry="7" fill="#020713" opacity=".72"/><g stroke="#a7f4ff" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">'+icons[kind]+'</g></svg>';
};
document.querySelectorAll('.om').forEach(m=>{const li=[...m.querySelectorAll('li')],st=document.createElement('div');st.className='stage3';const architecture=m.querySelector('.vm-architecture');
if(architecture){const caption=architecture.querySelector('figcaption'),svg=architecture.querySelector('.vm-stack-model');st.classList.add('vm-stack-stage');st.setAttribute('role','img');st.setAttribute('aria-label',architecture.getAttribute('aria-label'));st.append(svg);if(caption){caption.classList.add('vm-architecture-caption');m.insertBefore(caption,m.querySelector('ol'))}architecture.remove()}
else{st.setAttribute('aria-hidden','true');st.innerHTML=m.dataset.m.split('|').map(r=>{const nodes=r.split(',');return '<div class="row3">'+nodes.map((n,i)=>'<div class="bx" data-n="'+n+'">'+infraArt(n)+'<span>'+n+'</span></div>'+(i<nodes.length-1?'<span class="flow-link" aria-hidden="true"></span>':'')).join('')+'</div>'}).join('')}
const b=document.createElement('button');b.type='button';b.className='btn';m.prepend(st);m.append(b);
let n=0,on=!matchMedia('(prefers-reduced-motion:reduce)').matches;
const show=i=>{n=i;const lit=li[i].dataset.on.split(',');li.forEach((l,x)=>{l.classList.toggle('on',x===i);const choice=l.querySelector('button');if(choice)choice.setAttribute('aria-pressed',String(x===i))});const parts=st.querySelectorAll('[data-stack-part]');if(parts.length)parts.forEach(x=>x.classList.toggle('on',lit.includes(x.dataset.stackPart)));else st.querySelectorAll('.bx').forEach(x=>x.classList.toggle('on',lit.includes(x.dataset.n)))},label=()=>b.textContent=on?'⏸ Pause':'▶ Play';
li.forEach((l,i)=>l.onclick=()=>{on=false;label();show(i)});b.onclick=()=>{on=!on;label()};show(0);label();
setInterval(()=>{if(on&&m.offsetParent)show((n+1)%li.length)},m.closest('#git-pipeline')?700:1100)});