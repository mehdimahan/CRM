/*********** Firebase Config – جایگزین کنید ***********/
const FIREBASE_CONFIG = {
    apiKey: "AIzaSyD8qlpZWPYLNJZZ9bGBCxzrdgTbNxetyVM",
    authDomain: "my-crm-1b0df.firebaseapp.com",
    databaseURL: "https://my-crm-1b0df-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "my-crm-1b0df",
    storageBucket: "my-crm-1b0df.firebasestorage.app",
    messagingSenderId: "1083197585220",
    appId: "1:1083197585220:web:9b9a361c9c5988dac64911",
	measurementId: "G-FGW1DC90PW"
};
/********************************************************/

// آماده‌سازی Firebase
firebase.initializeApp(FIREBASE_CONFIG);
const db = firebase.database();

/* ---------- ساختار پیش‌فرض اولیه ---------- */
const DEFAULT_MODULES = [
    {
        key: 'ideas', name: 'ایده ها', fields: [
            { key: 'اولویت', name: 'اولویت', type: 'text' },
            { key: 'وضعیت', name: 'وضعیت', type: 'select', options: ['ایده اولیه','دارای لینک','نیاز به لینک','در حال اجرا','اجرا شده'] },
            { key: 'ایده', name: 'ایده', type: 'longtext' },
            { key: 'پیشنهاد دهنده', name: 'پیشنهاد دهنده', type: 'text' },
            { key: 'ارتباط با', name: 'ارتباط با', type: 'text' },
            { key: 'تلفن', name: 'تلفن', type: 'phone' },
            { key: 'نتیجه اولیه', name: 'نتیجه اولیه', type: 'text' },
            { key: 'جلسه بعدی', name: 'جلسه بعدی', type: 'shamsi-date' },
            { key: 'نتیجه نهایی', name: 'نتیجه نهایی', type: 'text' },
            { key: 'آدرس', name: 'آدرس', type: 'text' },
            { key: 'اینستاگرام', name: 'اینستاگرام', type: 'text' },
            { key: 'وب سایت', name: 'وب سایت', type: 'url' },
            { key: 'توضیحات', name: 'توضیحات', type: 'longtext' }
        ],
        statuses: ['ایده اولیه','دارای لینک','نیاز به لینک','در حال اجرا','اجرا شده']
    },
    {
        key: 'daily', name: 'کارهای روزانه', fields: [
            { key: 'روز', name: 'روز', type: 'text' },
            { key: 'تاریخ', name: 'تاریخ', type: 'shamsi-date' },
            { key: 'عنوان کار', name: 'عنوان کار', type: 'text' },
            { key: 'توضیحات', name: 'توضیحات', type: 'longtext' },
            { key: 'وضعیت', name: 'وضعیت', type: 'select', options: ['امروز','این هفته','این ماه','عقب افتاده','انجام شده'] }
        ],
        statuses: ['امروز','این هفته','این ماه','عقب افتاده','انجام شده']
    },
    {
        key: 'followups', name: 'پیگیری ها', fields: [
            { key: 'روز', name: 'روز', type: 'text' },
            { key: 'تاریخ', name: 'تاریخ', type: 'shamsi-date' },
            { key: 'عنوان کار', name: 'عنوان کار', type: 'text' },
            { key: 'توضیحات', name: 'توضیحات', type: 'longtext' },
            { key: 'وضعیت', name: 'وضعیت', type: 'select', options: ['امروز','این هفته','این ماه','عقب افتاده','انجام شده'] }
        ],
        statuses: ['امروز','این هفته','این ماه','عقب افتاده','انجام شده']
    },
    {
        key: 'contacts', name: 'مخاطبین', fields: [
            { key: 'نام در خصوص ایده', name: 'نام در خصوص ایده', type: 'text' },
            { key: 'ارتباط با', name: 'ارتباط با', type: 'text' },
            { key: 'تلفن', name: 'تلفن', type: 'phone' },
            { key: 'آدرس', name: 'آدرس', type: 'text' },
            { key: 'اینستاگرام', name: 'اینستاگرام', type: 'text' },
            { key: 'وب سایت', name: 'وب سایت', type: 'url' },
            { key: 'توضیحات', name: 'توضیحات', type: 'longtext' }
        ],
        statuses: []
    },
    {
        key: 'orders', name: 'سفارشات', fields: [
            { key: 'تاریخ', name: 'تاریخ', type: 'shamsi-date' },
            { key: 'نام', name: 'نام', type: 'text' },
            { key: 'استان', name: 'استان', type: 'text' },
            { key: 'شهرستان', name: 'شهرستان', type: 'text' },
            { key: 'آدرس', name: 'آدرس', type: 'text' },
            { key: 'کد پستی', name: 'کد پستی', type: 'text' },
            { key: 'تلفن تماس', name: 'تلفن تماس', type: 'phone' },
            { key: 'پرداخت از طریق', name: 'پرداخت از طریق', type: 'text' },
            { key: 'خرید از طریق', name: 'خرید از طریق', type: 'text' },
            { key: 'محصول خریداری شده', name: 'محصول خریداری شده', type: 'text' },
            { key: 'تعداد', name: 'تعداد', type: 'number' },
            { key: 'قیمت واحد', name: 'قیمت واحد', type: 'number' },
            { key: 'قیمت فروش', name: 'قیمت فروش', type: 'number' },
            { key: 'هزینه ارسال', name: 'هزینه ارسال', type: 'number' },
            { key: 'هزینه پست', name: 'هزینه پست', type: 'number' },
            { key: 'پرداختی مشتری', name: 'پرداختی مشتری', type: 'number' },
            { key: 'هزینه تهیه', name: 'هزینه تهیه', type: 'number' },
            { key: 'سود ما', name: 'سود ما', type: 'number' },
            { key: 'توضیحات', name: 'توضیحات', type: 'longtext' },
            { key: 'وضعیت سفارش', name: 'وضعیت سفارش', type: 'select', options: ['در انتظار','در حال انجام','تکمیل شده','لغو شده'] }
        ],
        statuses: ['در انتظار','در حال انجام','تکمیل شده','لغو شده']
    }
];

/* ---------- متغیرهای سراسری (کش محلی) ---------- */
let currentModule = 'ideas';
let editIndex = null;
let showingSettings = false;

let localSchema = null;
let localData = {};
let localSettings = null;
let localTrash = [];
let localLog = [];

/* ---------- توابع کمکی Firebase ---------- */
function loadInitialData() {
    // Schema
    db.ref('/schema').once('value').then(snap => {
        if (!snap.exists()) {
            db.ref('/schema').set(DEFAULT_MODULES);
            localSchema = DEFAULT_MODULES;
        } else {
            localSchema = snap.val();
        }
        db.ref('/schema').on('value', s => {
            localSchema = s.val() || DEFAULT_MODULES;
            if (!showingSettings) {
                renderTabs();
                renderFilters();
                renderList();
            }
        });
    });

    // Data
    db.ref('/data').once('value').then(snap => {
        localData = snap.val() || {};
        db.ref('/data').on('value', s => {
            localData = s.val() || {};
            if (!showingSettings) {
                renderList();
            }
        });
    });

    // Settings
    db.ref('/settings').once('value').then(snap => {
        const def = { theme:'blue', fontSize:'medium', columnVisibility:{}, searchFields:{} };
        localSettings = snap.val() || def;
        applyAppearance();
        db.ref('/settings').on('value', s => {
            localSettings = s.val() || def;
            applyAppearance();
            if (!showingSettings) renderList();
        });
    });

    // Trash
    db.ref('/trash').once('value').then(snap => {
        localTrash = snap.val() || [];
        db.ref('/trash').on('value', s => { localTrash = s.val() || []; });
    });

    // Log
    db.ref('/log').once('value').then(snap => {
        localLog = snap.val() || [];
        db.ref('/log').on('value', s => { localLog = s.val() || []; });
    });
}

function getSchema() {
    return localSchema || DEFAULT_MODULES;
}
function setSchema(schema) {
    db.ref('/schema').set(schema);
    localSchema = schema;
}
function getData() {
    return localData || {};
}
function setData(data) {
    db.ref('/data').set(data);
    localData = data;
}
function getSettings() {
    return localSettings || { theme:'blue', fontSize:'medium', columnVisibility:{}, searchFields:{} };
}
function setSettings(settings) {
    db.ref('/settings').set(settings);
    localSettings = settings;
}
function getTrash() {
    return localTrash || [];
}
function setTrash(trash) {
    db.ref('/trash').set(trash);
    localTrash = trash;
}
function getLog() {
    return localLog || [];
}
function setLog(log) {
    db.ref('/log').set(log);
    localLog = log;
}
function addLog(action, moduleKey, info) {
    const log = getLog();
    log.push({ time: new Date().toLocaleString('fa-IR'), module: moduleKey, action, info });
    setLog(log);
}

/* ---------- ظاهر ---------- */
function applyAppearance() {
    const settings = getSettings();
    const root = document.documentElement;
    const colors = { blue:'#007bff', green:'#28a745', black:'#222', red:'#dc3545', purple:'#6f42c1' };
    root.style.setProperty('--primary', colors[settings.theme] || '#007bff');
    document.body.className = 'font-' + (settings.fontSize || 'medium');
}

/* ---------- ماژول‌ها ---------- */
function getModule(key) {
    return getSchema().find(m => m.key === key);
}

/* ---------- رندر تب‌ها ---------- */
function renderTabs() {
    const nav = document.getElementById('tabs');
    nav.innerHTML = '';
    const schema = getSchema();
    schema.forEach(mod => {
        const btn = document.createElement('button');
        btn.textContent = mod.name;
        btn.dataset.moduleKey = mod.key;
        btn.onclick = () => {
            currentModule = mod.key;
            showingSettings = false;
            document.getElementById('settingsArea').style.display = 'none';
            document.getElementById('formArea').style.display = 'none';
            document.getElementById('listArea').style.display = '';
            document.getElementById('controls').style.display = '';
            editIndex = null;
            renderFilters();
            renderList();
            highlightTab(mod.key);
        };
        nav.appendChild(btn);
    });
    const settingsBtn = document.createElement('button');
    settingsBtn.textContent = 'تنظیمات';
    settingsBtn.id = 'settingsTab';
    settingsBtn.onclick = () => {
        showingSettings = true;
        document.getElementById('listArea').style.display = 'none';
        document.getElementById('formArea').style.display = 'none';
        document.getElementById('controls').style.display = 'none';
        document.getElementById('settingsArea').style.display = 'block';
        renderSettings();
        highlightTab('__settings__');
    };
    nav.appendChild(settingsBtn);
    if (showingSettings) settingsBtn.classList.add('active');
    else {
        const active = nav.querySelector(`[data-module-key="${currentModule}"]`);
        if (active) active.classList.add('active');
    }
}

function highlightTab(key) {
    document.querySelectorAll('#tabs button').forEach(b => b.classList.remove('active'));
    if (key === '__settings__') document.getElementById('settingsTab').classList.add('active');
    else {
        const btn = document.querySelector(`#tabs button[data-module-key="${key}"]`);
        if (btn) btn.classList.add('active');
    }
}

/* ---------- فیلترها ---------- */
function renderFilters() {
    const mod = getModule(currentModule);
    const filterBox = document.getElementById('filterBox');
    filterBox.innerHTML = '';
    if (!mod) return;
    filterBox.appendChild(new Option('همه', 'همه'));
    mod.statuses.forEach(st => filterBox.appendChild(new Option(st, st)));
    filterBox.onchange = renderList;
}

/* ---------- فرم‌ها ---------- */
function showForm(record = null) {
    const area = document.getElementById('formArea');
    area.style.display = 'block';
    area.innerHTML = '';
    const mod = getModule(currentModule);
    if (!mod) return;
    const form = document.createElement('div');
    mod.fields.forEach(field => {
        const wrapper = document.createElement('div');
        wrapper.style.margin = '5px 0';

        if (field.type === 'longtext') {
            const ta = document.createElement('textarea');
            ta.placeholder = field.name;
            ta.id = 'f_' + field.key;
            if (record) ta.value = record[field.key] || '';
            wrapper.appendChild(ta);
        } else if (field.type === 'select' && field.options) {
            const sel = document.createElement('select');
            sel.id = 'f_' + field.key;
            field.options.forEach(opt => {
                const o = document.createElement('option');
                o.value = opt; o.textContent = opt;
                sel.appendChild(o);
            });
            if (record) sel.value = record[field.key] || '';
            wrapper.appendChild(sel);
        } else if (field.type === 'multi-select' && field.options) {
            const values = record ? (record[field.key] || '').split(',').map(s => s.trim()) : [];
            field.options.forEach(opt => {
                const label = document.createElement('label');
                label.style.display = 'inline-block';
                label.style.marginLeft = '10px';
                const cb = document.createElement('input');
                cb.type = 'checkbox';
                cb.value = opt;
                cb.checked = values.includes(opt);
                cb.dataset.fieldKey = field.key;
                cb.classList.add('multi-cb');
                label.appendChild(cb);
                label.appendChild(document.createTextNode(' ' + opt));
                wrapper.appendChild(label);
            });
        } else if (field.type === 'checkbox') {
            const label = document.createElement('label');
            const cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.id = 'f_' + field.key;
            cb.checked = record && record[field.key] === 'بله';
            label.appendChild(cb);
            label.appendChild(document.createTextNode(' ' + field.name));
            wrapper.appendChild(label);
        } else {
            const input = document.createElement('input');
            input.type = field.type === 'number' ? 'number' :
                         field.type === 'phone' ? 'tel' :
                         field.type === 'email' ? 'email' :
                         field.type === 'url' ? 'url' : 'text';
            input.placeholder = field.type === 'shamsi-date' ? 'مثال: 1402/01/01' : field.name;
            input.id = 'f_' + field.key;
            if (record) input.value = record[field.key] || '';
            wrapper.appendChild(input);
        }
        form.appendChild(wrapper);
    });

    const saveBtn = document.createElement('button');
    saveBtn.textContent = editIndex === null ? 'ذخیره رکورد' : 'ذخیره تغییرات';
    saveBtn.onclick = saveRecord;
    form.appendChild(saveBtn);

    const cancelBtn = document.createElement('button');
    cancelBtn.textContent = 'انصراف';
    cancelBtn.style.background = '#6c757d';
    cancelBtn.onclick = () => { area.style.display = 'none'; editIndex = null; };
    form.appendChild(cancelBtn);

    area.appendChild(form);
}

function saveRecord() {
    const mod = getModule(currentModule);
    const data = getData();
    if (!data[currentModule]) data[currentModule] = [];
    const record = {};
    mod.fields.forEach(field => {
        if (field.type === 'multi-select') {
            const checks = document.querySelectorAll(`.multi-cb[data-field-key="${field.key}"]:checked`);
            record[field.key] = Array.from(checks).map(c => c.value).join(', ');
        } else if (field.type === 'checkbox') {
            record[field.key] = document.getElementById('f_' + field.key).checked ? 'بله' : 'خیر';
        } else {
            record[field.key] = document.getElementById('f_' + field.key).value;
        }
    });
    if (editIndex === null) {
        data[currentModule].push(record);
        addLog('افزودن', currentModule, record['ایده'] || record['عنوان کار'] || record['نام'] || '');
    } else {
        data[currentModule][editIndex] = record;
        addLog('ویرایش', currentModule, `رکورد ${editIndex+1}`);
        editIndex = null;
    }
    setData(data);
    document.getElementById('formArea').style.display = 'none';
}

function editRecord(index) {
    const data = getData();
    const rec = data[currentModule][index];
    editIndex = index;
    showForm(rec);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteRecord(index) {
    if (!confirm('آیا از حذف این رکورد مطمئن هستید؟')) return;
    const data = getData();
    const trash = getTrash();
    const rec = data[currentModule][index];
    trash.push({ module: currentModule, record: rec, deletedAt: new Date().toLocaleString('fa-IR') });
    setTrash(trash);
    data[currentModule].splice(index, 1);
    setData(data);
    addLog('حذف (به سطل زباله)', currentModule, `رکورد ${index+1}`);
}

/* ---------- نمایش لیست ---------- */
function renderList() {
    const data = getData();
    const records = data[currentModule] || [];
    const list = document.getElementById('listArea');
    list.innerHTML = '';
    const mod = getModule(currentModule);
    if (!mod) return;
    const settings = getSettings();
    const search = document.getElementById('searchBox').value.toLowerCase();
    const filter = document.getElementById('filterBox').value;
    let searchFields = (settings.searchFields && settings.searchFields[currentModule]) || mod.fields.map(f => f.key);
    const colVis = (settings.columnVisibility && settings.columnVisibility[currentModule]) || {};
    const visibleFields = mod.fields.filter(f => colVis[f.key] !== false);

    const table = document.createElement('table');
    let html = '<thead><tr><th>ردیف</th>';
    visibleFields.forEach(f => html += `<th>${f.name}</th>`);
    html += '<th>عملیات</th></tr></thead><tbody>';

    let row = 1;
    records.forEach((rec, idx) => {
        if (search) {
            const txt = searchFields.map(f => (rec[f] || '').toString().toLowerCase()).join(' ');
            if (!txt.includes(search)) return;
        }
        if (filter && filter !== 'همه') {
            const txt = Object.values(rec).join(' ').toLowerCase();
            if (!txt.includes(filter.toLowerCase())) return;
        }
        html += '<tr><td>' + row + '</td>';
        visibleFields.forEach(f => html += `<td>${rec[f.key] || ''}</td>`);
        html += `<td><button onclick="editRecord(${idx})">ویرایش</button> <button class="danger" onclick="deleteRecord(${idx})">حذف</button></td></tr>`;
        row++;
    });
    html += '</tbody>';
    table.innerHTML = html;
    const container = document.createElement('div');
    container.className = 'table-container';
    container.appendChild(table);
    list.appendChild(container);
}

/* ---------- بخش تنظیمات (کامل) ---------- */
function renderSettings() {
    const area = document.getElementById('settingsArea');
    area.innerHTML = '';
    const schema = getSchema();
    const settings = getSettings();

    // 1. مدیریت ماژول‌ها
    const sec1 = document.createElement('div');
    sec1.className = 'settings-section';
    sec1.innerHTML = '<h3>مدیریت ماژول‌ها</h3>';
    const modList = document.createElement('div');
    schema.forEach((mod, idx) => {
        const row = document.createElement('div');
        row.className = 'module-row';
        row.innerHTML = `
            <strong>${mod.name}</strong> (${mod.key})
            <button data-action="editModule" data-key="${mod.key}">ویرایش نام</button>
            <button data-action="deleteModule" data-key="${mod.key}" class="danger">حذف</button>
            <button data-action="moveUp" data-key="${mod.key}" ${idx===0?'disabled':''}>↑</button>
            <button data-action="moveDown" data-key="${mod.key}" ${idx===schema.length-1?'disabled':''}>↓</button>
            <button data-action="manageFields" data-key="${mod.key}">مدیریت فیلدها و وضعیت‌ها</button>
        `;
        modList.appendChild(row);
    });
    const addModBtn = document.createElement('button');
    addModBtn.textContent = 'افزودن ماژول جدید';
    addModBtn.onclick = () => {
        const key = prompt('کلید ماژول (لاتین):');
        if (!key) return;
        const name = prompt('نام ماژول:');
        if (!name) return;
        const newMod = { key, name, fields: [], statuses: [] };
        schema.push(newMod);
        setSchema(schema);
        renderTabs();
        renderSettings();
    };
    modList.appendChild(addModBtn);
    sec1.appendChild(modList);
    area.appendChild(sec1);

    // 2. مدیریت فیلدها و وضعیت‌ها
    const sec2 = document.createElement('div');
    sec2.className = 'settings-section';
    sec2.innerHTML = '<h3>مدیریت فیلدها و وضعیت‌ها</h3>';
    const moduleSelect = document.createElement('select');
    schema.forEach(mod => moduleSelect.appendChild(new Option(mod.name, mod.key)));
    const fieldsContainer = document.createElement('div');
    const statusContainer = document.createElement('div');

    const refreshFieldsStatuses = (modKey) => {
        const mod = schema.find(m => m.key === modKey);
        if (!mod) return;
        fieldsContainer.innerHTML = '<h4>فیلدها</h4>';
        mod.fields.forEach((field, fIdx) => {
            const row = document.createElement('div');
            row.className = 'field-row';
            row.innerHTML = `
                <span>${field.name} (${field.type})</span>
                <button data-action="editField" data-mod="${modKey}" data-idx="${fIdx}">ویرایش</button>
                <button data-action="deleteField" data-mod="${modKey}" data-idx="${fIdx}" class="danger">حذف</button>
                <button data-action="moveFieldUp" data-mod="${modKey}" data-idx="${fIdx}" ${fIdx===0?'disabled':''}>↑</button>
                <button data-action="moveFieldDown" data-mod="${modKey}" data-idx="${fIdx}" ${fIdx===mod.fields.length-1?'disabled':''}>↓</button>
            `;
            fieldsContainer.appendChild(row);
        });
        const addFieldBtn = document.createElement('button');
        addFieldBtn.textContent = 'افزودن فیلد';
        addFieldBtn.onclick = () => addFieldForm(modKey);
        fieldsContainer.appendChild(addFieldBtn);

        statusContainer.innerHTML = '<h4>وضعیت‌ها</h4>';
        mod.statuses.forEach((st, sIdx) => {
            const row = document.createElement('div');
            row.className = 'status-row';
            row.innerHTML = `
                <span>${st}</span>
                <button data-action="editStatus" data-mod="${modKey}" data-idx="${sIdx}">ویرایش</button>
                <button data-action="deleteStatus" data-mod="${modKey}" data-idx="${sIdx}" class="danger">حذف</button>
            `;
            statusContainer.appendChild(row);
        });
        const addStatusBtn = document.createElement('button');
        addStatusBtn.textContent = 'افزودن وضعیت';
        addStatusBtn.onclick = () => {
            const val = prompt('نام وضعیت جدید:');
            if (!val) return;
            mod.statuses.push(val);
            setSchema(schema);
            refreshFieldsStatuses(modKey);
            renderFilters();
        };
        statusContainer.appendChild(addStatusBtn);
    };

    moduleSelect.onchange = (e) => refreshFieldsStatuses(e.target.value);
    sec2.appendChild(moduleSelect);
    sec2.appendChild(fieldsContainer);
    sec2.appendChild(statusContainer);
    area.appendChild(sec2);

    // 3. تنظیمات ظاهری
    const sec3 = document.createElement('div');
    sec3.className = 'settings-section';
    sec3.innerHTML = '<h3>تنظیمات ظاهری</h3>';
    const themeSelect = document.createElement('select');
    ['blue','green','black','red','purple'].forEach(c => {
        const o = new Option(c, c);
        if (settings.theme === c) o.selected = true;
        themeSelect.appendChild(o);
    });
    const fontSizeSelect = document.createElement('select');
    ['small','medium','large'].forEach(s => {
        const o = new Option(s === 'small' ? 'کوچک' : s === 'large' ? 'بزرگ' : 'متوسط', s);
        if (settings.fontSize === s) o.selected = true;
        fontSizeSelect.appendChild(o);
    });
    sec3.appendChild(document.createTextNode('رنگ اصلی: '));
    sec3.appendChild(themeSelect);
    sec3.appendChild(document.createElement('br'));
    sec3.appendChild(document.createTextNode('اندازه فونت: '));
    sec3.appendChild(fontSizeSelect);
    sec3.appendChild(document.createElement('br'));
    const applyBtn = document.createElement('button');
    applyBtn.textContent = 'اعمال';
    applyBtn.onclick = () => {
        settings.theme = themeSelect.value;
        settings.fontSize = fontSizeSelect.value;
        setSettings(settings);
        applyAppearance();
    };
    sec3.appendChild(applyBtn);
    area.appendChild(sec3);

    // 4. مدیریت ستون‌های جدول
    const sec4 = document.createElement('div');
    sec4.className = 'settings-section';
    sec4.innerHTML = '<h3>مدیریت ستون‌های جدول</h3>';
    const colModSelect = document.createElement('select');
    schema.forEach(mod => colModSelect.appendChild(new Option(mod.name, mod.key)));
    const colCheckboxes = document.createElement('div');
    const refreshColumns = (modKey) => {
        const mod = schema.find(m => m.key === modKey);
        if (!mod) return;
        const colVis = settings.columnVisibility[modKey] || {};
        colCheckboxes.innerHTML = '';
        mod.fields.forEach(f => {
            const label = document.createElement('label');
            label.style.display = 'block';
            const cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.checked = colVis[f.key] !== false;
            cb.dataset.fieldKey = f.key;
            cb.dataset.moduleKey = modKey;
            label.appendChild(cb);
            label.appendChild(document.createTextNode(' ' + f.name));
            colCheckboxes.appendChild(label);
        });
    };
    colModSelect.onchange = (e) => refreshColumns(e.target.value);
    sec4.appendChild(colModSelect);
    sec4.appendChild(colCheckboxes);
    const saveColBtn = document.createElement('button');
    saveColBtn.textContent = 'ذخیره ستون‌ها';
    saveColBtn.onclick = () => {
        const modKey = colModSelect.value;
        const checks = colCheckboxes.querySelectorAll('input');
        const vis = {};
        checks.forEach(cb => vis[cb.dataset.fieldKey] = cb.checked);
        settings.columnVisibility[modKey] = vis;
        setSettings(settings);
        renderList();
    };
    sec4.appendChild(saveColBtn);
    area.appendChild(sec4);

    // 5. تنظیمات جستجو
    const sec5 = document.createElement('div');
    sec5.className = 'settings-section';
    sec5.innerHTML = '<h3>تنظیمات جستجو</h3>';
    const searchModSelect = document.createElement('select');
    schema.forEach(mod => searchModSelect.appendChild(new Option(mod.name, mod.key)));
    const searchFieldsDiv = document.createElement('div');
    const refreshSearchFields = (modKey) => {
        const mod = schema.find(m => m.key === modKey);
        if (!mod) return;
        const sf = settings.searchFields[modKey] || [];
        searchFieldsDiv.innerHTML = '';
        mod.fields.forEach(f => {
            const label = document.createElement('label');
            label.style.display = 'block';
            const cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.checked = sf.length === 0 || sf.includes(f.key);
            cb.dataset.fieldKey = f.key;
            cb.dataset.moduleKey = modKey;
            label.appendChild(cb);
            label.appendChild(document.createTextNode(' ' + f.name));
            searchFieldsDiv.appendChild(label);
        });
        searchFieldsDiv.innerHTML += '<small>اگر هیچکدام انتخاب نشود، همه فیلدها جستجو می‌شوند.</small>';
    };
    searchModSelect.onchange = (e) => refreshSearchFields(e.target.value);
    sec5.appendChild(searchModSelect);
    sec5.appendChild(searchFieldsDiv);
    const saveSearchBtn = document.createElement('button');
    saveSearchBtn.textContent = 'ذخیره';
    saveSearchBtn.onclick = () => {
        const modKey = searchModSelect.value;
        const checks = searchFieldsDiv.querySelectorAll('input');
        const selected = Array.from(checks).filter(c => c.checked).map(c => c.dataset.fieldKey);
        settings.searchFields[modKey] = selected;
        setSettings(settings);
    };
    sec5.appendChild(saveSearchBtn);
    area.appendChild(sec5);

    // 6. پشتیبان‌گیری و بازیابی
    const sec6 = document.createElement('div');
    sec6.className = 'settings-section';
    sec6.innerHTML = '<h3>پشتیبان‌گیری و بازیابی</h3>';
    const exportBtn = document.createElement('button');
    exportBtn.textContent = 'خروجی JSON (پشتیبان کامل)';
    exportBtn.onclick = () => {
        const backup = {
            schema: getSchema(),
            data: getData(),
            settings: getSettings(),
            trash: getTrash(),
            log: getLog()
        };
        const blob = new Blob([JSON.stringify(backup, null, 2)], {type: 'application/json'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'crm_backup.json';
        a.click();
        URL.revokeObjectURL(url);
    };
    sec6.appendChild(exportBtn);

    const importLabel = document.createElement('label');
    importLabel.textContent = ' انتخاب فایل پشتیبان: ';
    const importInput = document.createElement('input');
    importInput.type = 'file';
    importInput.accept = '.json';
    importInput.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const backup = JSON.parse(ev.target.result);
                if (confirm('آیا اطلاعات فعلی با این پشتیبان جایگزین شود؟')) {
                    if (backup.schema) setSchema(backup.schema);
                    if (backup.data) setData(backup.data);
                    if (backup.settings) setSettings(backup.settings);
                    if (backup.trash) setTrash(backup.trash);
                    if (backup.log) setLog(backup.log);
                    alert('بازیابی با موفقیت انجام شد. صفحه دوباره بارگذاری می‌شود.');
                    location.reload();
                }
            } catch (err) {
                alert('فایل نامعتبر است.');
            }
        };
        reader.readAsText(file);
    };
    sec6.appendChild(importLabel);
    sec6.appendChild(importInput);
    area.appendChild(sec6);

    // 7. سطل زباله
    const sec7 = document.createElement('div');
    sec7.className = 'settings-section';
    sec7.innerHTML = '<h3>سطل زباله</h3>';
    const trashList = document.createElement('div');
    const refreshTrash = () => {
        const trash = getTrash();
        trashList.innerHTML = '';
        if (trash.length === 0) {
            trashList.textContent = 'سطل زباله خالی است.';
        } else {
            trash.forEach((item, idx) => {
                const row = document.createElement('div');
                row.style.border = '1px solid #ccc';
                row.style.padding = '5px';
                row.style.margin = '5px 0';
                row.innerHTML = `
                    ماژول: ${item.module} | تاریخ حذف: ${item.deletedAt}<br>
                    <pre>${JSON.stringify(item.record, null, 2)}</pre>
                    <button data-action="restoreTrash" data-idx="${idx}">بازیابی</button>
                    <button data-action="deletePermanently" data-idx="${idx}" class="danger">حذف دائمی</button>
                `;
                trashList.appendChild(row);
            });
        }
    };
    refreshTrash();
    sec7.appendChild(trashList);
    area.appendChild(sec7);

    // 8. تاریخچه تغییرات
    const sec8 = document.createElement('div');
    sec8.className = 'settings-section';
    sec8.innerHTML = '<h3>تاریخچه تغییرات</h3>';
    const logContainer = document.createElement('div');
    const refreshLog = () => {
        const log = getLog();
        logContainer.innerHTML = '';
        log.slice().reverse().forEach(entry => {
            const p = document.createElement('p');
            p.textContent = `[${entry.time}] ${entry.module}: ${entry.action} - ${entry.info}`;
            logContainer.appendChild(p);
        });
    };
    refreshLog();
    sec8.appendChild(logContainer);
    area.appendChild(sec8);

    // 9. گزارش‌ها
    const sec9 = document.createElement('div');
    sec9.className = 'settings-section';
    sec9.innerHTML = '<h3>گزارش‌های سریع</h3>';
    const reportModSelect = document.createElement('select');
    schema.forEach(mod => reportModSelect.appendChild(new Option(mod.name, mod.key)));
    const reportFieldSelect = document.createElement('select');
    const reportResult = document.createElement('div');
    const runReport = () => {
        const modKey = reportModSelect.value;
        const mod = schema.find(m => m.key === modKey);
        if (!mod) return;
        const data = getData();
        const records = data[modKey] || [];
        const numericFieldKey = reportFieldSelect.value;
        reportResult.innerHTML = `<p>تعداد کل رکوردها: ${records.length}</p>`;
        if (numericFieldKey) {
            let sum = 0;
            records.forEach(rec => {
                const val = parseFloat(rec[numericFieldKey]);
                if (!isNaN(val)) sum += val;
            });
            reportResult.innerHTML += `<p>مجموع ${numericFieldKey}: ${sum}</p>`;
        }
    };
    const populateReportFields = () => {
        const modKey = reportModSelect.value;
        const mod = schema.find(m => m.key === modKey);
        reportFieldSelect.innerHTML = '<option value="">-- انتخاب فیلد عددی --</option>';
        if (mod) {
            mod.fields.filter(f => f.type === 'number').forEach(f => {
                reportFieldSelect.appendChild(new Option(f.name, f.key));
            });
        }
    };
    reportModSelect.onchange = () => { populateReportFields(); runReport(); };
    reportFieldSelect.onchange = runReport;
    sec9.appendChild(document.createTextNode('ماژول: '));
    sec9.appendChild(reportModSelect);
    sec9.appendChild(document.createElement('br'));
    sec9.appendChild(document.createTextNode('فیلد عددی: '));
    sec9.appendChild(reportFieldSelect);
    sec9.appendChild(reportResult);
    area.appendChild(sec9);

    // 10. همگام‌سازی (غیرفعال)
    const sec10 = document.createElement('div');
    sec10.className = 'settings-section';
    sec10.innerHTML = '<h3>تنظیمات همگام‌سازی</h3><p>این قابلیت در آینده فعال خواهد شد.</p>';
    area.appendChild(sec10);

    // پردازش کلیک‌های داخل تنظیمات
    area.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        const action = btn.dataset.action;
        const modKey = btn.dataset.key || btn.dataset.mod;
        if (!action) return;

        if (action === 'editModule') {
            const mod = schema.find(m => m.key === modKey);
            if (mod) {
                const newName = prompt('نام جدید:', mod.name);
                if (newName) { mod.name = newName; setSchema(schema); renderTabs(); renderSettings(); }
            }
        } else if (action === 'deleteModule') {
            if (confirm(`ماژول ${modKey} و تمام داده‌های آن حذف شود؟`)) {
                const idx = schema.findIndex(m => m.key === modKey);
                schema.splice(idx, 1);
                setSchema(schema);
                const data = getData();
                delete data[modKey];
                setData(data);
                renderTabs();
                renderSettings();
            }
        } else if (action === 'moveUp' || action === 'moveDown') {
            const idx = schema.findIndex(m => m.key === modKey);
            const swap = action === 'moveUp' ? idx - 1 : idx + 1;
            if (swap >= 0 && swap < schema.length) {
                [schema[idx], schema[swap]] = [schema[swap], schema[idx]];
                setSchema(schema);
                renderTabs();
                renderSettings();
            }
        } else if (action === 'manageFields') {
            moduleSelect.value = modKey;
            moduleSelect.dispatchEvent(new Event('change'));
        } else if (action === 'editField') {
            const fIdx = parseInt(btn.dataset.idx);
            const mod = schema.find(m => m.key === modKey);
            if (mod && mod.fields[fIdx]) {
                const field = mod.fields[fIdx];
                const newName = prompt('نام فیلد:', field.name);
                if (newName) field.name = newName;
                const newType = prompt('نوع فیلد (text, number, longtext, date, shamsi-date, select, multi-select, checkbox, phone, email, url):', field.type);
                if (newType) {
                    field.type = newType;
                    if ((newType === 'select' || newType === 'multi-select') && !field.options) field.options = [];
                    if (newType === 'select' || newType === 'multi-select') {
                        const optsStr = prompt('گزینه‌ها (با کاما جدا کنید):', (field.options || []).join(','));
                        if (optsStr !== null) field.options = optsStr.split(',').map(s => s.trim()).filter(s => s);
                    } else delete field.options;
                }
                setSchema(schema);
                refreshFieldsStatuses(modKey);
            }
        } else if (action === 'deleteField') {
            const fIdx = parseInt(btn.dataset.idx);
            const mod = schema.find(m => m.key === modKey);
            if (mod) { mod.fields.splice(fIdx, 1); setSchema(schema); refreshFieldsStatuses(modKey); }
        } else if (action === 'moveFieldUp' || action === 'moveFieldDown') {
            const fIdx = parseInt(btn.dataset.idx);
            const mod = schema.find(m => m.key === modKey);
            if (mod) {
                const swap = action === 'moveFieldUp' ? fIdx - 1 : fIdx + 1;
                if (swap >= 0 && swap < mod.fields.length) {
                    [mod.fields[fIdx], mod.fields[swap]] = [mod.fields[swap], mod.fields[fIdx]];
                    setSchema(schema);
                    refreshFieldsStatuses(modKey);
                }
            }
        } else if (action === 'editStatus') {
            const sIdx = parseInt(btn.dataset.idx);
            const mod = schema.find(m => m.key === modKey);
            if (mod && mod.statuses[sIdx]) {
                const newVal = prompt('نام وضعیت:', mod.statuses[sIdx]);
                if (newVal) { mod.statuses[sIdx] = newVal; setSchema(schema); refreshFieldsStatuses(modKey); renderFilters(); }
            }
        } else if (action === 'deleteStatus') {
            const sIdx = parseInt(btn.dataset.idx);
            const mod = schema.find(m => m.key === modKey);
            if (mod) { mod.statuses.splice(sIdx, 1); setSchema(schema); refreshFieldsStatuses(modKey); renderFilters(); }
        } else if (action === 'restoreTrash') {
            const idx = parseInt(btn.dataset.idx);
            const trash = getTrash();
            if (trash[idx]) {
                const { module, record } = trash[idx];
                const data = getData();
                if (!data[module]) data[module] = [];
                data[module].push(record);
                setData(data);
                trash.splice(idx, 1);
                setTrash(trash);
                addLog('بازیابی از سطل زباله', module, record['نام'] || record['عنوان کار'] || '');
                refreshTrash();
                renderList();
            }
        } else if (action === 'deletePermanently') {
            const idx = parseInt(btn.dataset.idx);
            const trash = getTrash();
            if (trash[idx]) { trash.splice(idx, 1); setTrash(trash); refreshTrash(); }
        }
    });

    // مقداردهی اولیه
    if (schema.length > 0) {
        moduleSelect.value = schema[0].key;
        refreshFieldsStatuses(schema[0].key);
        colModSelect.value = schema[0].key;
        refreshColumns(schema[0].key);
        searchModSelect.value = schema[0].key;
        refreshSearchFields(schema[0].key);
    }
    populateReportFields();
    runReport();
}

/* ---------- فرم افزودن فیلد (تنظیمات) ---------- */
function addFieldForm(modKey) {
    const name = prompt('نام فیلد:');
    if (!name) return;
    const type = prompt('نوع فیلد (text, number, longtext, date, shamsi-date, select, multi-select, checkbox, phone, email, url):', 'text');
    if (!type) return;
    const field = { key: name, name, type };
    if (type === 'select' || type === 'multi-select') {
        const opts = prompt('گزینه‌ها (با کاما جدا کنید):');
        field.options = opts ? opts.split(',').map(s => s.trim()).filter(s => s) : [];
    }
    const schema = getSchema();
    const mod = schema.find(m => m.key === modKey);
    if (mod) {
        mod.fields.push(field);
        setSchema(schema);
        const select = document.querySelector('#settingsArea select'); // اولین select
        if (select) {
            select.value = modKey;
            select.dispatchEvent(new Event('change'));
        }
    }
}

/* ---------- راه‌اندازی ---------- */
document.getElementById('searchBox').oninput = renderList;
loadInitialData();
// کمی تأخیر برای اطمینان از بارگذاری اولیه
setTimeout(() => {
    renderTabs();
    renderFilters();
    renderList();
}, 500);
