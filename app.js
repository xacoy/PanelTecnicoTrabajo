// ============================================
// GESTIÓN DIARIA V2 - APLICACIÓN MEJORADA
// Mejoras: Seguridad XSS, Accesibilidad, Rendimiento, Validación
// ============================================

const APP_VERSION = '3.3.1';

// ============================================
// ICONOS (línea, heredan el color del texto)
// ============================================

const Icons = {
    paths: {
        link: ['M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71', 'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'],
        clipboard: ['M8 4h8v3H8z', 'M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2', 'M9 13h6', 'M9 17h4'],
        pin: ['M12 17v5', 'M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z'],
        refresh: ['M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8', 'M3 3v5h5', 'M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16', 'M16 16h5v5'],
        more: ['M12 12h.01', 'M19 12h.01', 'M5 12h.01'],
        pencil: ['M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z', 'm15 5 4 4'],
        copy: ['M20 9h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2z', 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1'],
        trash: ['M3 6h18', 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6', 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'],
        x: ['M18 6 6 18', 'm6 6 12 12'],
        note: ['M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z', 'M15 3v6h6'],
        listcheck: ['m9 11 3 3L22 4', 'M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'],
        plus: ['M5 12h14', 'M12 5v14'],
        star: ['m12 2.5 2.94 5.96 6.58.96-4.76 4.64 1.12 6.55L12 17.52l-5.88 3.09 1.12-6.55L2.48 9.42l6.58-.96z'],
        chev: ['m6 9 6 6 6-6'],
        search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'm21 21-4.3-4.3'],
        sparkles: ['m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z', 'M19 3v4', 'M21 5h-4', 'M5 17v4', 'M7 19H3'],
        calendar: ['M8 2v4', 'M16 2v4', 'M3 10h18', 'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z'],
        chart: ['M3 3v18h18', 'M18 17V9', 'M13 17V5', 'M8 17v-3'],
        cog: ['M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z'],
        download: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5', 'M12 15V3'],
        upload: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm17 8-5-5-5 5', 'M12 3v12'],
        alert: ['m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3', 'M12 9v4', 'M12 17h.01'],
        user: ['M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],
        printer: ['M6 9V2h12v7', 'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2', 'M6 14h12v8H6z'],
        file: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M16 13H8', 'M16 17H8'],
        sliders: ['M4 21v-7', 'M4 10V3', 'M12 21v-9', 'M12 8V3', 'M20 21v-5', 'M20 12V3', 'M1 14h6', 'M9 8h6', 'M17 16h6']
    },

    svg(name) {
        const parts = (this.paths[name] || []).map(d => `<path d="${d}"/>`).join('');
        return `<svg class="ico-svg" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${parts}</svg>`;
    },

    apply(root = document) {
        root.querySelectorAll('i[data-icon]').forEach(el => {
            el.innerHTML = this.svg(el.dataset.icon);
        });
    }
};

// ============================================
// UTILIDADES DE VALIDACIÓN Y SANITIZACIÓN
// ============================================

const Validators = {
    isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    },

    isValidDate(dateString) {
        const regex = /^\d{4}-\d{2}-\d{2}$/;
        if (!regex.test(dateString)) return false;
        const date = new Date(dateString + 'T00:00:00');
        return !isNaN(date.getTime());
    },

    sanitizeText(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

// ============================================
// UTILIDADES DOM SEGURAS
// ============================================

const DomUtils = {
    createEl(tag, options = {}) {
        const el = document.createElement(tag);
        if (options.class) el.className = options.class;
        if (options.id) el.id = options.id;
        if (options.text) el.textContent = options.text;
        if (options.html) el.innerHTML = options.html;
        if (options.attrs) Object.entries(options.attrs).forEach(([k, v]) => el.setAttribute(k, v));
        if (options.on) Object.entries(options.on).forEach(([event, handler]) =>
            el.addEventListener(event, handler)
        );
        return el;
    },

    setText(el, text) {
        el.textContent = text;
    },

    setAttr(el, key, value) {
        el.setAttribute(key, value);
    },

    getById(id) {
        return document.getElementById(id);
    },

    query(selector) {
        return document.querySelector(selector);
    },

    queryAll(selector) {
        return document.querySelectorAll(selector);
    }
};

// ============================================
// ESTADO GLOBAL Y CONFIGURACIÓN
// ============================================

const State = {
    currentQuarter: 1,
    currentType: 'incidencia',
    currentRole: 'generada',
    database: [],
    linkData: [],
    widgets: [],
    editingItemId: null,
    editType: 'incidencia',
    editRole: 'generada',

    quarterMonths: {
        1: { names: ["Enero", "Febrero", "Marzo"], nums: [1, 2, 3] },
        2: { names: ["Abril", "Mayo", "Junio"], nums: [4, 5, 6] },
        3: { names: ["Julio", "Agosto", "Septiembre"], nums: [7, 8, 9] },
        4: { names: ["Octubre", "Noviembre", "Diciembre"], nums: [10, 11, 12] }
    },

    // Datos de ejemplo. Los enlaces reales se cargan desde data/links.json
    // (ignorado por git) o con "Cargar" desde una copia de seguridad.
    INITIAL_LINKS: [
        {
            title: 'Categoría 1', id: 'c-ticketing', min: false, links: [
                { n: 'Ejemplo A', u: 'https://example.com/' }
            ]
        },
        {
            title: 'Categoría 2', id: 'c-activos', min: false, links: [
                { n: 'Ejemplo B', u: 'https://example.com/b' }
            ]
        }
    ],

    DEFAULT_WIDGETS: [
        {
            type: 'note',
            title: 'NOTA DE EJEMPLO',
            content: 'Escribe aquí tus plantillas o recordatorios.',
            min: true
        },
        {
            type: 'todo',
            title: 'TAREAS PENDIENTES',
            tasks: [],
            min: false
        }
    ]
};

// ============================================
// FORMATO DE DATOS
// ============================================

const Formatters = {
    getLocalTodayISO() {
        const today = new Date();
        const offset = today.getTimezoneOffset() * 60000;
        return new Date(today.getTime() - offset).toISOString().split('T')[0];
    },

    formatDateDM(dateString) {
        if (!dateString) return "";
        const parts = dateString.split('-');
        return parts.length === 3 ? `${parts[2]}-${parts[1]}` : dateString;
    },

    formatDateDMY(dateString) {
        if (!dateString) return "";
        const parts = dateString.split('-');
        return parts.length === 3 ? `${parts[2]}-${parts[1]}-${parts[0]}` : dateString;
    },

    formatDateLong(dateString) {
        if (!dateString) return "";
        const date = new Date(dateString + 'T00:00:00');
        return isNaN(date.getTime()) ? dateString : date.toLocaleDateString('es-ES',
            { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
    },

    getRoleLabel(role) {
        const labels = { generada: 'GEN', participada: 'PART', revisada: 'REV', intervenida: 'INT' };
        return labels[role] || (role ? role.charAt(0).toUpperCase() + role.slice(1) : '');
    }
};

// ============================================
// ALMACENAMIENTO LOCAL
// ============================================

const ReportConfig = {
    DEFAULTS: {
        worker: 'Nombre y apellidos - Puesto',
        unit: 'Órgano / Unidad',
        place: ''
    },
    KEYS: { worker: 'telework_worker_cfg', unit: 'telework_unit_cfg', place: 'telework_place_cfg' },

    get(field) {
        return localStorage.getItem(this.KEYS[field]) || this.DEFAULTS[field];
    },

    edit() {
        const labels = {
            worker: 'Empleado / Puesto (aparece en el informe impreso):',
            unit: 'Órgano / Unidad:',
            place: 'Localidad para la firma (opcional):'
        };
        Object.keys(this.KEYS).forEach(field => {
            const current = localStorage.getItem(this.KEYS[field]) || '';
            const value = prompt(labels[field], current);
            if (value === null) return;
            if (value.trim()) localStorage.setItem(this.KEYS[field], value.trim());
            else localStorage.removeItem(this.KEYS[field]);
        });
    }
};

const Storage = {
    loadDatabase() {
        try {
            return JSON.parse(localStorage.getItem('telework_db')) || [];
        } catch {
            return [];
        }
    },

    saveDatabase(data) {
        localStorage.setItem('telework_db', JSON.stringify(data));
    },

    loadLinks() {
        try {
            return JSON.parse(localStorage.getItem('gob_linkData_vFinal'));
        } catch {
            return null;
        }
    },

    // Enlaces por defecto: data/links.json (personal, no se sube a git),
    // luego data/links.example.json y, si no hay servidor, los de ejemplo del código
    async loadDefaultLinks() {
        for (const file of ['data/links.json', 'data/links.example.json']) {
            try {
                const res = await fetch(file);
                if (!res.ok) continue;
                const data = await res.json();
                if (Array.isArray(data) && data.length) return data;
            } catch { /* sin servidor (file://) o archivo inexistente */ }
        }
        return State.INITIAL_LINKS;
    },

    saveLinks(data) {
        localStorage.setItem('gob_linkData_vFinal', JSON.stringify(data));
    },

    loadWidgets() {
        try {
            const w = JSON.parse(localStorage.getItem('gob_widgets_vFinal')) || State.DEFAULT_WIDGETS;
            w.forEach(widget => {
                if (typeof widget.min !== 'boolean') widget.min = true;
                if (widget.type === 'todo') widget.min = false; // las listas se abren siempre al cargar
            });
            return w;
        } catch {
            return State.DEFAULT_WIDGETS;
        }
    },

    saveWidgets(data) {
        localStorage.setItem('gob_widgets_vFinal', JSON.stringify(data));
    },

    loadQuickNote() {
        return localStorage.getItem('gob_quick_note') || '';
    },

    saveQuickNote(data) {
        localStorage.setItem('gob_quick_note', data);
    },

    loadColumnWidths() {
        try {
            return JSON.parse(localStorage.getItem('gob_column_widths_v2'));
        } catch {
            return null;
        }
    },

    saveColumnWidths(data) {
        if (window.innerWidth > 1080) {
            localStorage.setItem('gob_column_widths_v2', JSON.stringify(data));
        }
    }
};

// ============================================
// FUNCIONES DE GESTIÓN DE ENLACES
// ============================================

// Selector de color (colores predefinidos, color libre y "Por defecto") para las ventanas de enlace y categoría
const ColorPicker = {
    PRESETS: ['#ef4444', '#f97316', '#eab308', '#22c55e', '#14b8a6', '#3b82f6', '#8b5cf6', '#ec4899', '#94a3b8'],

    create(prefix) {
        const presets = DomUtils.getById(`${prefix}-color-presets`);
        const input = DomUtils.getById(`${prefix}-color-input`);
        const reset = DomUtils.getById(`${prefix}-color-reset`);
        let value = null;

        const set = (color) => {
            value = LinksManager.isValidColor(color) ? color.toLowerCase() : null;
            presets.querySelectorAll('.link-color-dot').forEach(btn => {
                const on = btn.dataset.color === value;
                btn.classList.toggle('active', on);
                btn.setAttribute('aria-checked', String(on));
            });
            if (value) input.value = value;
            reset.classList.toggle('active', !value);
        };

        this.PRESETS.forEach(color => {
            const btn = DomUtils.createEl('button', {
                class: 'link-color-dot',
                attrs: { type: 'button', role: 'radio', 'aria-checked': 'false', 'aria-label': 'Color ' + color, title: color, 'data-color': color }
            });
            btn.style.background = color;
            btn.addEventListener('click', () => set(color));
            presets.appendChild(btn);
        });
        input.addEventListener('input', (e) => set(e.target.value));
        reset.addEventListener('click', () => set(null));

        return { set, get: () => value };
    }
};

// Menú de tres puntos (⋯) con acciones; se dibuja encima de todo para que ningún panel lo recorte
const ActionMenu = {
    current: null,

    button(items, label) {
        const btn = DomUtils.createEl('button', {
            class: 'btn-action-icon kebab',
            html: Icons.svg('more'),
            attrs: { type: 'button', title: 'Más acciones', 'aria-label': label || 'Más acciones', 'aria-haspopup': 'true', 'aria-expanded': 'false' }
        });
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const same = this.current && this.current.btn === btn;
            this.close();
            if (!same) this.open(btn, items);
        });
        return btn;
    },

    open(btn, items) {
        const menu = DomUtils.createEl('div', { class: 'action-menu', attrs: { role: 'menu' } });
        items.forEach(item => {
            const entry = DomUtils.createEl('button', {
                class: 'menu-item' + (item.danger ? ' danger' : ''),
                attrs: { type: 'button', role: 'menuitem' }
            });
            entry.innerHTML = Icons.svg(item.icon);
            entry.appendChild(DomUtils.createEl('span', { text: item.label }));
            entry.addEventListener('click', (e) => {
                e.stopPropagation();
                this.close();
                item.run();
            });
            menu.appendChild(entry);
        });
        document.body.appendChild(menu);

        const rect = btn.getBoundingClientRect();
        const w = menu.offsetWidth;
        const h = menu.offsetHeight;
        const left = Math.max(8, Math.min(rect.right - w, window.innerWidth - w - 8));
        const top = rect.bottom + 4 + h > window.innerHeight - 8 ? Math.max(8, rect.top - h - 4) : rect.bottom + 4;
        menu.style.left = left + 'px';
        menu.style.top = top + 'px';

        btn.setAttribute('aria-expanded', 'true');
        this.current = { menu, btn };
    },

    close() {
        if (!this.current) return;
        this.current.menu.remove();
        this.current.btn.setAttribute('aria-expanded', 'false');
        this.current = null;
    },

    init() {
        document.addEventListener('click', (e) => {
            if (this.current && !this.current.menu.contains(e.target)) this.close();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.close();
        });
        window.addEventListener('resize', () => this.close());
        window.addEventListener('scroll', () => this.close(), true);
    }
};

const LinksManager = {
    render() {
        const container = DomUtils.getById('links-container');
        const badge = DomUtils.getById('categories-count');

        DomUtils.setText(badge, `${State.linkData.length} ${State.linkData.length === 1 ? 'Categoría' : 'Categorías'}`);
        container.innerHTML = '';

        State.linkData.forEach((category, catIdx) => {
            const categoryDiv = this.createCategoryElement(category, catIdx);
            container.appendChild(categoryDiv);
        });

        Storage.saveLinks(State.linkData);
    },

    createCategoryElement(category, catIdx) {
        const hasColor = this.isValidColor(category.c);
        const categoryDiv = DomUtils.createEl('div', {
            class: `category ${category.min ? 'minimized' : ''} ${hasColor ? 'has-cat-color' : ''}`,
            attrs: { id: category.id }
        });
        if (hasColor) categoryDiv.style.setProperty('--cat-color', category.c);

        // Encabezado
        // Igual que las notas: la cabecera minimiza / expande y la flecha indica el estado
        const header = DomUtils.createEl('div', {
            class: 'category-header',
            attrs: { role: 'button', tabindex: '0', 'aria-expanded': String(!category.min), title: 'Minimizar / expandir' }
        });
        const titleWrap = DomUtils.createEl('div', { class: 'category-title-wrap' });
        titleWrap.appendChild(DomUtils.createEl('span', { class: 'note-chevron', html: Icons.svg('chev'), attrs: { 'aria-hidden': 'true' } }));
        const title = DomUtils.createEl('h3', { text: category.title });
        titleWrap.appendChild(title);
        header.addEventListener('click', (e) => {
            if (e.target.closest('.header-actions')) return;
            this.toggleMinimize(catIdx);
        });
        header.addEventListener('keydown', (e) => {
            if (e.target !== header || (e.key !== 'Enter' && e.key !== ' ')) return;
            e.preventDefault();
            this.toggleMinimize(catIdx);
        });

        const actions = DomUtils.createEl('div', { class: 'header-actions' });
        actions.appendChild(ActionMenu.button([
            { icon: 'pencil', label: 'Editar categoría…', run: () => this.openCategoryModal(catIdx) },
            { icon: 'plus', label: 'Añadir enlace…', run: () => this.addLink(catIdx) }
        ], 'Acciones de la categoría'));
        header.appendChild(titleWrap);
        header.appendChild(actions);

        // Lista de enlaces
        const linksList = DomUtils.createEl('div', { class: 'links-list' });
        // Los destacados van primero (sin cambiar el orden guardado) y el resto se atenúa
        const order = category.links.map((link, linkIdx) => ({ link, linkIdx }));
        order.sort((a, b) => (b.link.s ? 1 : 0) - (a.link.s ? 1 : 0) || a.linkIdx - b.linkIdx);
        if (order.some(o => o.link.s)) linksList.classList.add('has-star');
        order.forEach(({ link, linkIdx }) => {
            linksList.appendChild(this.createLinkElement(link, catIdx, linkIdx));
        });

        categoryDiv.appendChild(header);
        categoryDiv.appendChild(linksList);
        return categoryDiv;
    },

    createLinkElement(link, catIdx, linkIdx) {
        const wrapper = DomUtils.createEl('div', { class: 'link-wrapper' });

        const linkEl = DomUtils.createEl('a', {
            class: 'link-card',
            attrs: {
                href: Validators.isValidUrl(link.u) ? link.u : '#',
                target: '_blank',
                rel: 'noopener noreferrer'
            }
        });

        const dot = DomUtils.createEl('span', { class: 'dot' });
        const text = document.createTextNode(link.n);

        if (LinksManager.isValidColor(link.c)) {
            linkEl.classList.add('has-color');
            linkEl.style.setProperty('--link-color', link.c);
        }

        linkEl.appendChild(dot);
        linkEl.appendChild(text);
        if (link.s) {
            linkEl.classList.add('link-star');
            linkEl.appendChild(DomUtils.createEl('span', { class: 'link-star-mark', text: '★', attrs: { 'aria-label': 'Enlace destacado', title: 'Destacado' } }));
        }

        const controls = DomUtils.createEl('div', { class: 'controls-hover' });

        controls.appendChild(ActionMenu.button([
            { icon: 'pencil', label: 'Editar…', run: () => this.editLink(catIdx, linkIdx) },
            { icon: 'star', label: link.s ? 'Quitar destacado' : 'Destacar', run: () => this.toggleStar(catIdx, linkIdx) },
            { icon: 'trash', label: 'Eliminar', danger: true, run: () => this.deleteLink(catIdx, linkIdx) }
        ], 'Acciones del enlace'));

        wrapper.appendChild(linkEl);
        wrapper.appendChild(controls);
        return wrapper;
    },

    toggleStar(catIdx, linkIdx) {
        const link = State.linkData[catIdx].links[linkIdx];
        if (link.s) delete link.s; else link.s = true;
        this.render();
    },

    toggleMinimize(idx) {
        State.linkData[idx].min = !State.linkData[idx].min;
        this.render();
    },

    addLink(catIdx) {
        this.openModal(catIdx, null);
    },

    editLink(catIdx, linkIdx) {
        this.openModal(catIdx, linkIdx);
    },

    isValidColor(value) {
        return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
    },

    modal: { catIdx: null, linkIdx: null },
    catModal: { catIdx: null },

    initModal() {
        this.picker = ColorPicker.create('link');
        this.catPicker = ColorPicker.create('cat');

        DomUtils.getById('btn-link-cancel').addEventListener('click', () => this.closeModal());
        DomUtils.getById('btn-link-save').addEventListener('click', () => this.saveModal());
        DomUtils.getById('linkModalOverlay').addEventListener('click', (e) => {
            if (e.target.id === 'linkModalOverlay') this.closeModal();
        });
        ['link-name', 'link-url'].forEach(id => {
            DomUtils.getById(id).addEventListener('keydown', (e) => {
                if (e.key === 'Enter') this.saveModal();
            });
        });

        DomUtils.getById('btn-cat-cancel').addEventListener('click', () => this.closeCategoryModal());
        DomUtils.getById('btn-cat-save').addEventListener('click', () => this.saveCategoryModal());
        DomUtils.getById('catModalOverlay').addEventListener('click', (e) => {
            if (e.target.id === 'catModalOverlay') this.closeCategoryModal();
        });
        DomUtils.getById('cat-name').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.saveCategoryModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape') return;
            if (DomUtils.getById('linkModalOverlay').classList.contains('open')) this.closeModal();
            if (DomUtils.getById('catModalOverlay').classList.contains('open')) this.closeCategoryModal();
        });
    },

    openCategoryModal(catIdx) {
        const category = State.linkData[catIdx];
        this.catModal.catIdx = catIdx;
        DomUtils.getById('cat-name').value = category.title;
        DomUtils.getById('cat-color-input').value = '#3b82f6';
        this.catPicker.set(category.c);
        DomUtils.setText(DomUtils.getById('cat-modal-error'), '');
        DomUtils.getById('catModalOverlay').classList.add('open');
        DomUtils.getById('cat-name').focus();
    },

    closeCategoryModal() {
        DomUtils.getById('catModalOverlay').classList.remove('open');
    },

    saveCategoryModal() {
        const name = DomUtils.getById('cat-name').value.trim();
        if (!name) {
            DomUtils.setText(DomUtils.getById('cat-modal-error'), 'Escribe un nombre para la categoría.');
            return;
        }
        const category = State.linkData[this.catModal.catIdx];
        category.title = name;
        const color = this.catPicker.get();
        if (color) category.c = color;
        else delete category.c;
        this.closeCategoryModal();
        this.render();
    },

    openModal(catIdx, linkIdx) {
        const link = linkIdx === null ? null : State.linkData[catIdx].links[linkIdx];
        this.modal.catIdx = catIdx;
        this.modal.linkIdx = linkIdx;
        DomUtils.setText(DomUtils.getById('link-modal-title'), link ? '✎ Editar enlace' : '➕ Nuevo enlace');
        DomUtils.getById('link-name').value = link ? link.n : '';
        DomUtils.getById('link-url').value = link ? link.u : '';
        DomUtils.getById('link-color-input').value = '#3b82f6';
        this.picker.set(link ? link.c : null);
        DomUtils.setText(DomUtils.getById('link-modal-error'), '');
        DomUtils.getById('linkModalOverlay').classList.add('open');
        DomUtils.getById('link-name').focus();
    },

    closeModal() {
        DomUtils.getById('linkModalOverlay').classList.remove('open');
    },

    saveModal() {
        const name = DomUtils.getById('link-name').value.trim();
        const url = DomUtils.getById('link-url').value.trim();
        const error = DomUtils.getById('link-modal-error');

        if (!name) {
            DomUtils.setText(error, 'Escribe un nombre para el enlace.');
            return;
        }
        if (!Validators.isValidUrl(url)) {
            DomUtils.setText(error, 'URL no válida. Incluye http:// o https://');
            return;
        }

        const link = { n: name, u: url };
        const color = this.picker.get();
        if (color) link.c = color;

        const links = State.linkData[this.modal.catIdx].links;
        if (this.modal.linkIdx !== null && links[this.modal.linkIdx].s) link.s = true;
        if (this.modal.linkIdx === null) links.push(link);
        else links[this.modal.linkIdx] = link;

        this.closeModal();
        this.render();
    },

    deleteLink(catIdx, linkIdx) {
        if (!confirm("¿Eliminar este enlace?")) return;
        State.linkData[catIdx].links.splice(linkIdx, 1);
        this.render();
    }
};

// ============================================
// FUNCIONES DE GESTIÓN DE WIDGETS
// ============================================

// Cabecera que minimiza / expande una caja (bloc de notas y listas). Solo dura la sesión.
const NoteBox = {
    bind(box, header, onExpand) {
        header.addEventListener('click', (e) => {
            if (e.target.closest('.header-actions')) return;
            const collapsed = !box.classList.contains('collapsed');
            box.classList.toggle('collapsed', collapsed);
            header.setAttribute('aria-expanded', String(!collapsed));
            if (!collapsed && onExpand) onExpand();
            if (box._onToggle) box._onToggle(collapsed);
        });
        header.addEventListener('keydown', (e) => {
            if (e.target !== header || (e.key !== 'Enter' && e.key !== ' ')) return;
            e.preventDefault();
            header.click();
        });
    }
};

// Aviso temporal con acción opcional de deshacer
const Toast = {
    el: null,
    timer: null,

    show(message, undo) {
        this.hide();
        const el = DomUtils.createEl('div', { class: 'toast', attrs: { role: 'status' } });
        el.appendChild(DomUtils.createEl('span', { text: message }));
        if (undo) {
            const btn = DomUtils.createEl('button', { class: 'toast-undo', text: 'Deshacer', attrs: { type: 'button' } });
            btn.addEventListener('click', () => { this.hide(); undo(); });
            el.appendChild(btn);
        }
        document.body.appendChild(el);
        this.el = el;
        this.timer = setTimeout(() => this.hide(), 7000);
    },

    hide() {
        clearTimeout(this.timer);
        if (this.el) this.el.remove();
        this.el = null;
    }
};

// Utilidades de las tareas: sintaxis rápida (!prioridad @fecha #etiqueta), fechas y chips
const TodoUtil = {
    PRI_NAME: { h: 'alta', m: 'media', l: 'baja' },
    PRI_ORDER: { h: 0, m: 1, l: 2 },
    PRI_ICON: { h: '▲', m: '◆', l: '▼' },
    DAYS: ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'],

    norm(s) {
        return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    },

    iso(date) {
        const p = (n) => String(n).padStart(2, '0');
        return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
    },

    fromIso(iso) {
        const [y, m, d] = iso.split('-').map(Number);
        return new Date(y, m - 1, d);
    },

    addDays(n) {
        const d = new Date();
        d.setDate(d.getDate() + n);
        return this.iso(d);
    },

    // Días desde hoy hasta la fecha (negativo = ya pasó)
    diffDays(iso) {
        return Math.round((this.fromIso(iso) - this.fromIso(this.addDays(0))) / 86400000);
    },

    validDate(y, m, d) {
        const date = new Date(y, m - 1, d);
        return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d ? this.iso(date) : null;
    },

    // hoy, mañana, pasado, lunes…domingo (el próximo), 3d, 15/12, 15/12/2026, 2026-12-15
    parseDate(raw) {
        const s = this.norm(raw);
        if (s === 'hoy') return this.addDays(0);
        if (s === 'manana') return this.addDays(1);
        if (s === 'pasado') return this.addDays(2);
        let m = s.match(/^(\d{1,3})d$/);
        if (m) return this.addDays(+m[1]);
        const wd = this.DAYS.indexOf(s);
        if (wd >= 0) return this.addDays((wd - new Date().getDay() + 7) % 7 || 7);
        m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if (m) return this.validDate(+m[1], +m[2], +m[3]);
        m = s.match(/^(\d{1,2})[/.-](\d{1,2})(?:[/.-](\d{2,4}))?$/);
        if (m) {
            let y = m[3] ? +m[3] : new Date().getFullYear();
            if (y < 100) y += 2000;
            return this.validDate(y, +m[2], +m[1]);
        }
        return null;
    },

    // Separa el texto de la tarea de sus marcas: { t, p?, due?, g? }
    parse(text) {
        const out = {};
        let t = ' ' + String(text) + ' ';
        t = t.replace(/(\s)!(alta|media|baja)(?=\s)/i, (all, sp, word) => {
            out.p = { alta: 'h', media: 'm', baja: 'l' }[this.norm(word)];
            return sp;
        });
        t = t.replace(/(\s)@(\S+)(?=\s)/, (all, sp, word) => {
            const due = this.parseDate(word);
            if (!due) return all;
            out.due = due;
            return sp;
        });
        t = t.replace(/(\s)#([\p{L}\p{N}_-]+)(?=\s)/u, (all, sp, word) => {
            out.g = word;
            return sp;
        });
        out.t = t.replace(/\s+/g, ' ').trim();
        return out;
    },

    // Texto editable de una tarea, con su sintaxis rápida
    serialize(task) {
        return [task.t, task.p ? '!' + this.PRI_NAME[task.p] : '', task.due ? '@' + task.due : '', task.g ? '#' + task.g : '']
            .filter(Boolean).join(' ');
    },

    // Orden por importancia: hechas al final, prioridad (alta primero) y fecha más cercana
    sortKey(task) {
        return [task.d ? 1 : 0, this.PRI_ORDER[task.p] ?? 3, task.due || '9999-99-99'];
    },

    compare(a, b) {
        const ka = this.sortKey(a);
        const kb = this.sortKey(b);
        return ka[0] - kb[0] || ka[1] - kb[1] || ka[2].localeCompare(kb[2]);
    },

    // Grupo de una tarea pendiente: late, today, soon (con fecha) o none (sin fecha)
    group(task) {
        if (task.d) return null;
        if (!task.due) return 'none';
        const n = this.diffDays(task.due);
        return n < 0 ? 'late' : n === 0 ? 'today' : 'soon';
    },

    short(text) {
        return text.length > 28 ? text.slice(0, 27) + '…' : text;
    },

    // Chips (prioridad, fecha, etiqueta) de una tarea; las hechas van sin colores de alerta
    chips(task, done, showEmpty) {
        const chips = [];
        if (task.p) chips.push({ cls: 'chip-pri-' + task.p, text: this.PRI_ICON[task.p] + ' ' + this.PRI_NAME[task.p], title: 'Prioridad ' + this.PRI_NAME[task.p] });
        if (task.due) {
            const n = this.diffDays(task.due);
            let cls = 'chip-ok';
            let text;
            if (n < 0) { cls = 'chip-late'; text = `vencida · ${-n} d`; }
            else if (n === 0) { cls = 'chip-soon'; text = 'vence hoy'; }
            else if (n === 1) { cls = 'chip-soon'; text = 'mañana'; }
            else if (n <= 6) text = `en ${n} d`;
            else text = this.fromIso(task.due).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
            chips.push({ cls: done ? 'chip-ok' : cls, text: '📅 ' + text, title: 'Fecha límite: ' + this.fromIso(task.due).toLocaleDateString('es-ES') });
        }
        else if (showEmpty && !done) chips.push({ cls: 'chip-nodate', text: '📅 SIN FECHA', title: 'Sin fecha límite' });
        if (task.g) chips.push({ cls: 'chip-tag', text: '#' + task.g, title: 'Etiqueta' });
        return chips;
    },

    chipEl(chip) {
        return DomUtils.createEl('span', { class: 'todo-chip ' + chip.cls, text: chip.text, attrs: { title: chip.title } });
    },

    // Copia del contenido de una lista para poder deshacer un cambio
    snapshot(widget) {
        const saved = JSON.parse(JSON.stringify({ tasks: widget.tasks, archive: widget.archive || [] }));
        return () => {
            widget.tasks = saved.tasks;
            widget.archive = saved.archive;
        };
    }
};

const WidgetsManager = {
    render() {
        const container = DomUtils.getById('sidebar-container');
        container.innerHTML = '';

        // Las listas van primero (debajo del bloc de notas) y después las notas
        const order = State.widgets.map((widget, idx) => idx)
            .sort((a, b) => (State.widgets[a].type === 'todo' ? 0 : 1) - (State.widgets[b].type === 'todo' ? 0 : 1));
        order.forEach(idx => {
            const widget = State.widgets[idx];
            container.appendChild(widget.type === 'todo'
                ? this.createTodoBox(widget, idx)
                : this.createWidgetElement(widget, idx));
        });

        FieldSizes.fitAll();
        Storage.saveWidgets(State.widgets);
        Hero.update();
    },

    // Las notas usan el mismo estilo que el bloc de notas y las listas
    createWidgetElement(widget, idx) {
        const box = DomUtils.createEl('div', { class: 'quick-note-box note-box' });

        const header = DomUtils.createEl('div', {
            class: 'quick-note-header',
            attrs: { role: 'button', tabindex: '0', 'aria-expanded': String(!widget.min), title: 'Minimizar / expandir' }
        });
        const title = DomUtils.createEl('span', { class: 'quick-note-title' });
        title.appendChild(DomUtils.createEl('span', { class: 'note-chevron', html: Icons.svg('chev'), attrs: { 'aria-hidden': 'true' } }));
        title.appendChild(DomUtils.createEl('span', { class: 'note-icon', html: Icons.svg('note') }));
        title.appendChild(DomUtils.createEl('span', { class: 'note-title-text', text: widget.title }));
        header.appendChild(title);

        const actions = DomUtils.createEl('div', { class: 'header-actions' });
        actions.appendChild(ActionMenu.button([
            { icon: 'pencil', label: 'Renombrar…', run: () => this.editTitle(idx) },
            { icon: 'trash', label: 'Eliminar', danger: true, run: () => this.delete(idx) }
        ], 'Acciones de la nota'));
        header.appendChild(actions);

        const body = DomUtils.createEl('div', { class: 'note-body' });
        const textarea = DomUtils.createEl('textarea', {
            class: 'quick-note-textarea',
            text: widget.content,
            attrs: { placeholder: 'Escribe aquí tu nota...' }
        });
        if (widget.h) textarea.style.height = widget.h + 'px';
        else textarea.dataset.auto = '1';
        FieldSizes.observe(textarea, (h) => {
            delete textarea.dataset.auto;
            widget.h = h;
            Storage.saveWidgets(State.widgets);
        });
        textarea.addEventListener('input', (e) => {
            this.updateNote(idx, e.target.value);
            if (textarea.dataset.auto === '1') FieldSizes.fit(textarea);
        });
        body.appendChild(textarea);

        box.appendChild(header);
        box.appendChild(body);

        if (widget.min) box.classList.add('collapsed');
        box._onToggle = (collapsed) => {
            widget.min = collapsed;
            Storage.saveWidgets(State.widgets);
        };
        NoteBox.bind(box, header, () => FieldSizes.fitAll());
        return box;
    },

    // Campo de entrada y lista de tareas de una lista to-do
    buildTodoBody(widget, idx) {
        const input = DomUtils.createEl('input', {
            class: 'todo-in',
            attrs: {
                type: 'text',
                placeholder: '+ Tarea… !alta @viernes #etiqueta',
                'aria-label': 'Nueva tarea',
                title: 'Prioridad: !alta !media !baja · Fecha: @hoy @mañana @viernes @3d @15/12 · Etiqueta: #nombre'
            }
        });
        const preview = DomUtils.createEl('div', { class: 'todo-parse', attrs: { 'aria-live': 'polite' } });
        preview.hidden = true;
        input.addEventListener('input', () => {
            const parsed = TodoUtil.parse(input.value);
            const chips = TodoUtil.chips(parsed, false);
            preview.hidden = !chips.length;
            preview.replaceChildren(DomUtils.createEl('span', { text: 'Detectado:' }), ...chips.map(TodoUtil.chipEl));
        });
        input.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter' || e.isComposing) return;
            if (this.addTasks(widget, [input.value])) {
                this.focusInput = widget;
                this.render();
            }
        });
        // Pegar varias líneas: una tarea por línea
        input.addEventListener('paste', (e) => {
            const text = (e.clipboardData || window.clipboardData).getData('text');
            if (!/[\r\n]/.test(text)) return;
            e.preventDefault();
            if (this.addTasks(widget, text.split(/\r?\n/))) {
                this.focusInput = widget;
                this.render();
            }
        });
        if (this.focusInput === widget) {
            this.focusInput = null;
        }

        const list = DomUtils.createEl('ul', { class: 'todo-list' });
        delete widget.h; // la lista crece sola con sus tareas
        this.bindDropZone(list, widget, () => widget.tasks.length);
        let order = widget.tasks.map((task, ti) => ({ task, ti }));
        if (widget.auto !== false) order.sort((a, b) => TodoUtil.compare(a.task, b.task) || a.ti - b.ti);
        const filter = this.filters.get(widget);
        if (filter && order.some(o => TodoUtil.group(o.task) === filter)) order = order.filter(o => TodoUtil.group(o.task) === filter);
        order.forEach(({ task, ti }) => list.appendChild(this.buildTaskItem(widget, task, ti)));
        this.limitVisible(list);
        if (!widget.tasks.length) {
            list.appendChild(DomUtils.createEl('li', { class: 'todo-empty', text: 'Sin tareas' }));
        }

        const els = [input, preview];
        const strip = this.buildStrip(widget);
        if (strip) els.push(strip);
        els.push(list);
        if ((widget.archive || []).length) els.push(this.buildArchive(widget));
        return els;
    },

    // Franja resumen: vencidas, hoy y próximas; un clic filtra la lista a ese grupo
    filters: new WeakMap(),
    buildStrip(widget) {
        const counts = { late: 0, today: 0, soon: 0, none: 0 };
        widget.tasks.forEach(task => { const g = TodoUtil.group(task); if (g) counts[g]++; });
        if (!counts.late && !counts.today && !counts.soon && !counts.none) return null;
        const active = counts[this.filters.get(widget)] ? this.filters.get(widget) : null;
        const strip = DomUtils.createEl('div', { class: 'todo-strip', attrs: { role: 'group', 'aria-label': 'Resumen por fecha' } });
        [['late', 'vencidas', 'vencida'], ['today', 'para hoy', 'para hoy'], ['soon', 'próximas', 'próxima'], ['none', 'sin fecha', 'sin fecha']].forEach(([key, plural, singular]) => {
            if (!counts[key]) return;
            const pill = DomUtils.createEl('button', {
                class: `todo-pill pill-${key}` + (active === key ? ' on' : ''),
                attrs: { type: 'button', 'aria-pressed': String(active === key), title: active === key ? 'Quitar filtro' : 'Ver solo ' + plural }
            });
            pill.appendChild(DomUtils.createEl('b', { text: String(counts[key]) }));
            pill.appendChild(DomUtils.createEl('small', { text: counts[key] === 1 ? singular : plural }));
            pill.addEventListener('click', () => {
                if (active === key) this.filters.delete(widget);
                else this.filters.set(widget, key);
                this.render();
            });
            strip.appendChild(pill);
        });
        return strip;
    },

    // Una tarea: asa para arrastrar, franja de prioridad, casilla, texto, chips y acciones
    buildTaskItem(widget, task, ti) {
        const overdue = !task.d && task.due && TodoUtil.diffDays(task.due) < 0;
        const item = DomUtils.createEl('li', {
            class: 'todo-item' + (task.p ? ' pri-' + task.p : '') + (task.d ? ' is-done' : '') + (overdue ? ' overdue' : '')
        });

        const grip = DomUtils.createEl('span', {
            class: 'todo-grip',
            html: '⋮⋮',
            attrs: { title: 'Arrastrar para reordenar o mover a otra lista', 'aria-hidden': 'true' }
        });
        grip.addEventListener('mousedown', () => { item.draggable = true; });
        grip.addEventListener('mouseup', () => { item.draggable = false; });
        item.addEventListener('dragstart', (e) => {
            this.drag = { widget, ti };
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', task.t);
            item.classList.add('dragging');
        });
        item.addEventListener('dragend', () => {
            item.draggable = false;
            this.drag = null;
            this.clearDropMarks();
            item.classList.remove('dragging');
        });
        item.addEventListener('dragover', (e) => {
            if (!this.drag) return;
            e.preventDefault();
            e.stopPropagation();
            this.clearDropMarks();
            const rect = item.getBoundingClientRect();
            item.classList.add(e.clientY < rect.top + rect.height / 2 ? 'drop-before' : 'drop-after');
        });
        item.addEventListener('drop', (e) => {
            if (!this.drag) return;
            e.preventDefault();
            e.stopPropagation();
            const rect = item.getBoundingClientRect();
            this.moveTask(widget, e.clientY < rect.top + rect.height / 2 ? ti : ti + 1);
        });

        const checkbox = DomUtils.createEl('input', {
            attrs: { type: 'checkbox', 'aria-label': 'Marcar como hecha' }
        });
        checkbox.checked = !!task.d;
        checkbox.addEventListener('change', () => this.toggleTask(task));

        const main = DomUtils.createEl('div', { class: 'todo-main' });
        const text = DomUtils.createEl('span', {
            class: `todo-text ${task.d ? 'done' : ''}`,
            text: task.t
        });
        text.addEventListener('click', () => this.toggleTask(task));
        const head = DomUtils.createEl('div', { class: 'todo-head' });
        head.appendChild(text);
        main.appendChild(head);
        const chips = TodoUtil.chips(task, !!task.d, true);
        if (chips.length) {
            const meta = DomUtils.createEl('div', { class: 'todo-meta' });
            chips.forEach(chip => meta.appendChild(TodoUtil.chipEl(chip)));
            main.appendChild(meta);
        }
        const hasSubs = !!(task.s && task.s.length);
        const subsOpen = hasSubs && !this.closedSubs.has(task);
        if (hasSubs) {
            const doneCount = task.s.filter(x => x.d).length;
            const bar = DomUtils.createEl('div', { class: 'todo-subbar', attrs: { role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(task.s.length), 'aria-valuenow': String(doneCount) } });
            bar.appendChild(DomUtils.createEl('i'));
            bar.firstChild.style.width = (doneCount * 100 / task.s.length) + '%';
            main.appendChild(bar);
        }
        if (subsOpen || this.addingSub === task) main.appendChild(this.buildSubs(widget, task));
        if (task.n && this.openNotes.has(task)) main.appendChild(this.buildNoteBlock(main, task));

        const menu = [
            { icon: 'pencil', label: 'Editar tarea', run: () => this.startEditTask(item, main, task) },
            { icon: 'plus', label: 'Añadir subtarea…', run: () => this.startAddSub(task) },
            { icon: 'note', label: task.n ? 'Editar nota…' : 'Añadir nota…', run: () => this.startEditNote(main, task) }
        ];
        if (task.n) menu.push({ icon: 'x', label: 'Quitar nota', run: () => this.removeNote(widget, task) });
        menu.push({ icon: 'trash', label: 'Eliminar', danger: true, run: () => this.deleteTask(widget, ti) });
        const actions = DomUtils.createEl('div', { class: 'todo-actions' });
        if (hasSubs) actions.appendChild(this.buildSubCounter(task));
        if (task.n) actions.appendChild(this.buildNoteButton(main, task));
        actions.appendChild(ActionMenu.button(menu, 'Acciones de la tarea'));

        item.append(grip, checkbox, main, actions);
        return item;
    },

    // La lista muestra como mucho 5 tareas; el resto, con scroll. Se reajusta si cambia el alto de una tarea
    limitVisible(list) {
        const fit = () => {
            const items = list.querySelectorAll(':scope > .todo-item');
            if (items.length <= 5 || !list.offsetParent) { list.style.maxHeight = ''; return; }
            const gap = parseFloat(getComputedStyle(items[4]).marginBottom) || 0;
            const top = items[5].getBoundingClientRect().top - list.getBoundingClientRect().top + list.scrollTop;
            list.style.maxHeight = Math.max(80, Math.round(top - gap / 2)) + 'px';
        };
        if (window.ResizeObserver) {
            const ro = new ResizeObserver(fit);
            ro.observe(list);
            list.querySelectorAll(':scope > .todo-item').forEach(el => ro.observe(el));
        }
        requestAnimationFrame(fit);
    },

    // --- Notas de tarea ---
    openNotes: new WeakSet(),

    // Icono de bloc de notas junto al título: abre y cierra la nota
    buildNoteButton(main, task) {
        const open = this.openNotes.has(task);
        const preview = task.n.length > 90 ? task.n.slice(0, 89) + '…' : task.n;
        const btn = DomUtils.createEl('button', {
            class: 'todo-note-btn' + (open ? ' on' : ''),
            html: Icons.svg('note'),
            attrs: { type: 'button', title: preview, 'aria-label': 'Ver u ocultar la nota', 'aria-expanded': String(open) }
        });
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const show = !this.openNotes.has(task);
            if (show) this.openNotes.add(task);
            else this.openNotes.delete(task);
            btn.classList.toggle('on', show);
            btn.setAttribute('aria-expanded', String(show));
            const existing = main.querySelector('.todo-note');
            if (existing) existing.remove();
            if (show) main.appendChild(this.buildNoteBlock(main, task));
        });
        return btn;
    },

    // Contador «2/4»: pliega y despliega las subtareas
    buildSubCounter(task) {
        const doneCount = task.s.filter(x => x.d).length;
        const open = !this.closedSubs.has(task);
        const btn = DomUtils.createEl('button', {
            class: 'todo-sub-count' + (doneCount === task.s.length ? ' all' : ''),
            text: doneCount + '/' + task.s.length,
            attrs: { type: 'button', title: open ? 'Plegar subtareas' : 'Ver subtareas', 'aria-expanded': String(open) }
        });
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (open) this.closedSubs.add(task); else this.closedSubs.delete(task);
            this.render();
        });
        return btn;
    },

    buildNoteBlock(main, task) {
        const block = DomUtils.createEl('div', { class: 'todo-note', text: task.n, attrs: { title: 'Clic para editar la nota' } });
        block.addEventListener('click', () => this.startEditNote(main, task));
        return block;
    },

    // Edita la nota en el sitio: Ctrl+Enter o salir del campo guarda, Esc cancela
    startEditNote(main, task) {
        const existing = main.querySelector('.todo-note, .todo-note-edit');
        if (existing) existing.remove();
        const area = DomUtils.createEl('textarea', {
            class: 'todo-note-edit',
            attrs: { rows: '3', placeholder: 'Escribe la nota… (Ctrl+Enter para guardar)', 'aria-label': 'Nota de la tarea' }
        });
        area.value = task.n || '';
        const fit = () => { area.style.height = 'auto'; area.style.height = Math.min(area.scrollHeight + 2, 220) + 'px'; };
        area.addEventListener('input', fit);
        main.appendChild(area);
        area.focus();
        area.setSelectionRange(area.value.length, area.value.length);
        fit();

        let finished = false;
        const finish = (save) => {
            if (finished) return;
            finished = true;
            if (save) {
                const value = area.value.trim();
                if (value) task.n = value;
                else { delete task.n; this.openNotes.delete(task); }
            }
            this.render();
        };
        area.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') finish(false);
            else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) finish(true);
        });
        area.addEventListener('blur', () => finish(true));
    },

    removeNote(widget, task) {
        const undo = TodoUtil.snapshot(widget);
        delete task.n;
        this.openNotes.delete(task);
        this.render();
        Toast.show('Nota quitada', () => { undo(); this.render(); });
    },

    // Archivo de tareas hechas: plegable, con restaurar y vaciar
    openArchives: new WeakSet(),
    buildArchive(widget) {
        const wrap = DomUtils.createEl('div', { class: 'todo-archive' });
        const open = this.openArchives.has(widget);
        const head = DomUtils.createEl('div', {
            class: 'todo-archive-head',
            attrs: { role: 'button', tabindex: '0', 'aria-expanded': String(open) }
        });
        head.appendChild(DomUtils.createEl('span', { class: 'note-chevron', html: Icons.svg('chev'), attrs: { 'aria-hidden': 'true' } }));
        head.appendChild(DomUtils.createEl('span', { text: `Archivo (${widget.archive.length} hechas)` }));
        const toggle = () => {
            if (this.openArchives.has(widget)) this.openArchives.delete(widget);
            else this.openArchives.add(widget);
            this.render();
        };
        head.addEventListener('click', toggle);
        head.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
        });
        wrap.classList.toggle('collapsed', !open);
        wrap.appendChild(head);

        if (open) {
            const list = DomUtils.createEl('ul', { class: 'todo-list todo-archive-list' });
            widget.archive.forEach((task, ai) => {
                const li = DomUtils.createEl('li', { class: 'todo-item' });
                li.appendChild(DomUtils.createEl('span', { class: 'todo-text done', text: task.t }));
                const menu = [
                    {
                        icon: 'refresh', label: 'Restaurar a la lista',
                        run: () => {
                            const [t] = widget.archive.splice(ai, 1);
                            t.d = false;
                            widget.tasks.push(t);
                            this.render();
                        }
                    },
                    {
                        icon: 'trash', label: 'Borrar definitivamente', danger: true,
                        run: () => {
                            const undo = TodoUtil.snapshot(widget);
                            widget.archive.splice(ai, 1);
                            this.render();
                            Toast.show('Tarea borrada del archivo', () => { undo(); this.render(); });
                        }
                    }
                ];
                const actions = DomUtils.createEl('div', { class: 'todo-actions' });
                actions.appendChild(ActionMenu.button(menu, 'Acciones de la tarea archivada'));
                li.appendChild(actions);
                list.appendChild(li);
            });
            wrap.appendChild(list);
            const clear = DomUtils.createEl('button', {
                class: 'todo-archive-clear', text: 'Vaciar archivo',
                attrs: { type: 'button' }
            });
            clear.addEventListener('click', () => {
                const undo = TodoUtil.snapshot(widget);
                widget.archive = [];
                this.render();
                Toast.show('Archivo vaciado', () => { undo(); this.render(); });
            });
            wrap.appendChild(clear);
        }
        return wrap;
    },

    // --- Arrastrar y soltar ---
    drag: null,
    focusInput: null,

    clearDropMarks() {
        document.querySelectorAll('.drop-before, .drop-after, .drop-target').forEach(el =>
            el.classList.remove('drop-before', 'drop-after', 'drop-target'));
    },

    // Permite soltar al final de una lista (o en una vacía) y sobre la cabecera de la lista
    bindDropZone(el, widget, endIndex) {
        el.addEventListener('dragover', (e) => {
            if (!this.drag) return;
            e.preventDefault();
            this.clearDropMarks();
            el.classList.add('drop-target');
        });
        el.addEventListener('drop', (e) => {
            if (!this.drag) return;
            e.preventDefault();
            this.moveTask(widget, endIndex());
        });
    },

    // Mueve la tarea arrastrada a la posición `to` de la lista destino
    moveTask(target, to) {
        const src = this.drag;
        this.drag = null;
        this.clearDropMarks();
        if (!src) return;
        const [task] = src.widget.tasks.splice(src.ti, 1);
        if (src.widget === target && src.ti < to) to--;
        target.tasks.splice(Math.max(0, Math.min(to, target.tasks.length)), 0, task);
        this.render();
    },

    // Listas minimizadas durante la sesión (siempre se abren al cargar)
    collapsedTodos: new WeakSet(),

    // Las listas usan el mismo estilo que el bloc de notas
    createTodoBox(widget, idx) {
        const box = DomUtils.createEl('div', { class: 'quick-note-box todo-box' });

        const header = DomUtils.createEl('div', {
            class: 'quick-note-header',
            attrs: { role: 'button', tabindex: '0', 'aria-expanded': 'true', title: 'Minimizar / expandir' }
        });
        const title = DomUtils.createEl('span', { class: 'quick-note-title' });
        title.appendChild(DomUtils.createEl('span', { class: 'note-chevron', html: Icons.svg('chev'), attrs: { 'aria-hidden': 'true' } }));
        title.appendChild(DomUtils.createEl('span', { class: 'note-icon', html: Icons.svg('listcheck') }));
        title.appendChild(DomUtils.createEl('span', { class: 'note-title-text', text: widget.title }));
        const done = widget.tasks.filter(task => task.d).length;
        title.appendChild(DomUtils.createEl('span', {
            class: 'counter-badge',
            text: `${done}/${widget.tasks.length}`,
            attrs: { title: 'Tareas hechas / total' }
        }));
        const high = widget.tasks.filter(task => !task.d && task.p === 'h').length;
        const late = widget.tasks.filter(task => !task.d && task.due && TodoUtil.diffDays(task.due) < 0).length;
        if (high) title.appendChild(DomUtils.createEl('span', { class: 'counter-badge badge-alta', text: `▲ ${high}`, attrs: { title: `${high} de prioridad alta pendientes` } }));
        if (late) title.appendChild(DomUtils.createEl('span', { class: 'counter-badge badge-late', text: `⏰ ${late}`, attrs: { title: `${late} vencidas` } }));
        header.appendChild(title);

        const actions = DomUtils.createEl('div', { class: 'header-actions' });
        const menu = [
            { icon: 'pencil', label: 'Renombrar…', run: () => this.editTitle(idx) },
            { icon: 'listcheck', label: widget.auto !== false ? '✓ Importantes primero (automático)' : 'Importantes primero (automático)', run: () => this.toggleAuto(widget) },
            { icon: 'listcheck', label: 'Ordenar ahora y fijar el orden', run: () => this.sortTasks(widget) }
        ];
        if (done) menu.push({ icon: 'trash', label: `Limpiar hechas (${done})`, run: () => this.archiveDone(widget) });
        menu.push({ icon: 'copy', label: 'Copiar como texto', run: () => this.copyList(widget) });
        menu.push({ icon: 'trash', label: 'Eliminar', danger: true, run: () => this.delete(idx) });
        actions.appendChild(ActionMenu.button(menu, 'Acciones de la lista'));
        header.appendChild(actions);
        this.bindDropZone(header, widget, () => widget.tasks.length);

        const progress = DomUtils.createEl('div', {
            class: 'todo-progress',
            attrs: { role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(widget.tasks.length ? Math.round(done * 100 / widget.tasks.length) : 0), 'aria-label': 'Progreso de la lista' }
        });
        progress.appendChild(DomUtils.createEl('i'));
        progress.firstChild.style.width = (widget.tasks.length ? done * 100 / widget.tasks.length : 0) + '%';

        const body = DomUtils.createEl('div', { class: 'note-body' });
        this.buildTodoBody(widget, idx).forEach(el => body.appendChild(el));

        box.appendChild(header);
        box.appendChild(progress);
        box.appendChild(body);

        if (this.collapsedTodos.has(widget)) {
            box.classList.add('collapsed');
            header.setAttribute('aria-expanded', 'false');
        }
        box._onToggle = (collapsed) => {
            if (collapsed) this.collapsedTodos.add(widget);
            else this.collapsedTodos.delete(widget);
            Hero.update();
        };
        NoteBox.bind(box, header);
        return box;
    },

    toggleMinimize(idx) {
        State.widgets[idx].min = !State.widgets[idx].min;
        this.render();
    },

    updateNote(idx, value) {
        State.widgets[idx].content = value;
        Storage.saveWidgets(State.widgets);
    },

    // Añade tareas desde texto con la sintaxis rápida; devuelve true si añadió alguna
    addTasks(widget, lines) {
        let added = false;
        lines.forEach(line => {
            const parsed = TodoUtil.parse(line);
            if (!parsed.t) return;
            widget.tasks.push({ ...parsed, d: false });
            added = true;
        });
        return added;
    },

    toggleTask(task) {
        task.d = !task.d;
        if (task.d && task.s) task.s.forEach(x => { x.d = true; });
        this.render();
        if (task.d) this.askGestor(task);
    },

    // --- Subtareas ---
    closedSubs: new WeakSet(),
    addingSub: null,

    toggleSub(task, si) {
        const sub = task.s[si];
        sub.d = !sub.d;
        let completed = false;
        if (sub.d && !task.d && task.s.every(x => x.d)) { task.d = true; completed = true; }
        else if (!sub.d && task.d) task.d = false;
        this.render();
        if (completed) this.askGestor(task, true);
    },

    startAddSub(task) {
        this.closedSubs.delete(task);
        this.addingSub = task;
        this.render();
        this.focusSubInput();
    },

    focusSubInput() {
        const input = document.querySelector('.todo-sub-in:not(.todo-edit)');
        if (input) input.focus();
    },

    removeSub(widget, task, si) {
        const undo = TodoUtil.snapshot(widget);
        const [sub] = task.s.splice(si, 1);
        if (!task.s.length) delete task.s;
        this.render();
        Toast.show(`Subtarea «${TodoUtil.short(sub.t)}» borrada`, () => { undo(); this.render(); });
    },

    buildSubs(widget, task) {
        const box = DomUtils.createEl('div', { class: 'todo-subs' });
        (task.s || []).forEach((sub, si) => {
            const row = DomUtils.createEl('div', { class: 'todo-sub' + (sub.d ? ' done' : '') });
            const cb = DomUtils.createEl('input', { attrs: { type: 'checkbox', 'aria-label': 'Marcar subtarea como hecha' } });
            cb.checked = !!sub.d;
            cb.addEventListener('change', () => this.toggleSub(task, si));
            const label = DomUtils.createEl('span', { class: 'todo-sub-text', text: sub.t });
            label.addEventListener('click', () => this.toggleSub(task, si));
            const menu = [
                { icon: 'pencil', label: 'Editar subtarea', run: () => this.startEditSub(row, task, si) },
                { icon: 'trash', label: 'Eliminar', danger: true, run: () => this.removeSub(widget, task, si) }
            ];
            row.append(cb, label, ActionMenu.button(menu, 'Acciones de la subtarea'));
            box.appendChild(row);
        });
        if (this.addingSub === task) {
            const input = DomUtils.createEl('input', {
                class: 'todo-in todo-sub-in',
                attrs: { type: 'text', placeholder: 'Nueva subtarea… (Enter para otra, Esc para acabar)', 'aria-label': 'Nueva subtarea' }
            });
            let finished = false;
            const commit = (keepOpen) => {
                if (finished) return;
                finished = true;
                const value = input.value.trim();
                if (value) { (task.s = task.s || []).push({ t: value, d: false }); if (task.d) task.d = false; }
                this.addingSub = keepOpen && value ? task : null;
                this.render();
                if (this.addingSub) this.focusSubInput();
            };
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') { e.preventDefault(); commit(true); }
                else if (e.key === 'Escape') { e.preventDefault(); commit(false); }
            });
            input.addEventListener('blur', () => commit(false));
            box.appendChild(input);
        }
        return box;
    },

    startEditSub(row, task, si) {
        const sub = task.s[si];
        const input = DomUtils.createEl('input', { class: 'todo-in todo-sub-in', attrs: { type: 'text', 'aria-label': 'Editar subtarea' } });
        input.value = sub.t;
        row.replaceChildren(input);
        input.focus();
        input.select();
        let finished = false;
        const finish = (save) => {
            if (finished) return;
            finished = true;
            const value = input.value.trim();
            if (save && value) sub.t = value;
            this.render();
        };
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') finish(true);
            else if (e.key === 'Escape') finish(false);
        });
        input.addEventListener('blur', () => finish(true));
    },

    // --- Pasar una tarea hecha al Gestor ---
    askGestor(task, auto) {
        this.closeAsk();
        const el = DomUtils.createEl('div', { class: 'gestor-ask', attrs: { role: 'alertdialog', 'aria-label': 'Mandar al Gestor' } });
        el.appendChild(DomUtils.createEl('div', { class: 'gestor-ask-q' }));
        el.firstChild.append(
            DomUtils.createEl('strong', { text: auto ? 'Todas las subtareas hechas. ' : '¡Tarea hecha! ' }),
            document.createTextNode('¿Mandar «' + TodoUtil.short(task.t) + '» al Gestor?')
        );
        const yes = DomUtils.createEl('button', { class: 'gestor-ask-yes', text: 'Sí, abrir Gestor', attrs: { type: 'button' } });
        const no = DomUtils.createEl('button', { class: 'gestor-ask-no', text: 'No', attrs: { type: 'button' } });
        const bar = DomUtils.createEl('div', { class: 'gestor-ask-btns' });
        bar.append(yes, no);
        el.appendChild(bar);
        yes.addEventListener('click', () => { this.closeAsk(); this.sendToGestor(task); });
        no.addEventListener('click', () => this.closeAsk());
        el.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.closeAsk(); });
        document.body.appendChild(el);
        this.askEl = el;
        yes.focus();
    },

    closeAsk() {
        if (this.askEl) this.askEl.remove();
        this.askEl = null;
    },

    // Abre el Gestor con el formulario relleno para completarlo o corregirlo
    sendToGestor(task) {
        Layout.reveal('gestor');
        TaskManager.setTodayDate();
        const subs = (task.s || []).filter(x => x.d).map(x => x.t);
        const desc = DomUtils.getById('ins-desc');
        desc.value = task.t + (subs.length ? ' (' + subs.join('; ') + ')' : '');
        const ticket = task.t.match(/\b(?:INC|REQ|RITM|CHG)?\d{5,}\b/i);
        if (ticket) DomUtils.getById('ins-id').value = ticket[0].toUpperCase();
        const form = DomUtils.getById('main-form');
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        form.classList.remove('flash');
        void form.offsetWidth;
        form.classList.add('flash');
        setTimeout(() => form.classList.remove('flash'), 2200);
        desc.focus();
        desc.select();
        if (typeof FieldSizes !== 'undefined') FieldSizes.fitAll();
    },

    // Edita la tarea en el sitio (con su sintaxis rápida): Enter guarda, Esc cancela
    startEditTask(item, mainEl, task) {
        const input = DomUtils.createEl('input', {
            class: 'todo-in todo-edit',
            attrs: { type: 'text', 'aria-label': 'Editar tarea' }
        });
        input.value = TodoUtil.serialize(task);
        item.replaceChild(input, mainEl);
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);

        let finished = false;
        const finish = (save) => {
            if (finished) return;
            finished = true;
            const parsed = TodoUtil.parse(input.value);
            if (save && parsed.t) {
                delete task.p; delete task.due; delete task.g;
                Object.assign(task, parsed);
            }
            this.render();
        };
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') finish(true);
            else if (e.key === 'Escape') finish(false);
        });
        input.addEventListener('blur', () => finish(true));
    },

    deleteTask(widget, ti) {
        const undo = TodoUtil.snapshot(widget);
        const [task] = widget.tasks.splice(ti, 1);
        this.render();
        Toast.show(`Tarea «${TodoUtil.short(task.t)}» borrada`, () => { undo(); this.render(); });
    },

    // Mueve las tareas hechas al archivo de la lista
    archiveDone(widget) {
        const undo = TodoUtil.snapshot(widget);
        const done = widget.tasks.filter(task => task.d);
        if (!done.length) return;
        widget.archive = (widget.archive || []).concat(done);
        widget.tasks = widget.tasks.filter(task => !task.d);
        this.render();
        Toast.show(`${done.length} ${done.length === 1 ? 'tarea archivada' : 'tareas archivadas'}`, () => { undo(); this.render(); });
    },

    // Ordena de verdad las tareas de la lista (hechas al final, luego prioridad y fecha)
    sortTasks(widget) {
        const undo = TodoUtil.snapshot(widget);
        widget.tasks = widget.tasks
            .map((task, i) => ({ task, i }))
            .sort((a, b) => TodoUtil.compare(a.task, b.task) || a.i - b.i)
            .map(x => x.task);
        widget.auto = false;
        this.render();
        Toast.show('Lista ordenada', () => { undo(); this.render(); });
    },

    // Orden automático: lo importante siempre arriba, sin tocar el orden guardado
    toggleAuto(widget) {
        widget.auto = widget.auto === false;
        this.render();
        Toast.show(widget.auto ? 'Importantes primero: activado' : 'Importantes primero: desactivado');
    },

    // Copia la lista como checklist de texto
    copyList(widget) {
        const text = widget.title + '\n' + widget.tasks.map(task => {
            const note = task.n ? '\n' + task.n.split(/\r?\n/).map(line => '    > ' + line).join('\n') : '';
            const subs = (task.s || []).map(x => `\n    - [${x.d ? 'x' : ' '}] ${x.t}`).join('');
            return `- [${task.d ? 'x' : ' '}] ${TodoUtil.serialize(task)}${subs}${note}`;
        }).join('\n');
        const done = () => Toast.show('Lista copiada al portapapeles');
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => prompt('Copia la lista:', text));
        else prompt('Copia la lista:', text);
    },

    editTitle(idx) {
        const newTitle = prompt("Nuevo título:", State.widgets[idx].title);
        if (!newTitle || !newTitle.trim()) return;
        State.widgets[idx].title = newTitle.toUpperCase();
        this.render();
    },

    delete(idx) {
        if (!confirm("¿Eliminar este bloque?")) return;
        State.widgets.splice(idx, 1);
        this.render();
    },

    create(type) {
        const title = prompt("Título del bloque:");
        if (!title || !title.trim()) return;
        State.widgets.push({
            type,
            title: title.toUpperCase(),
            content: '',
            tasks: [],
            archive: [],
            min: false
        });
        this.render();
    }
};

// ============================================
// FUNCIONES DE NOTAS RÁPIDAS
// ============================================

const QuickNotes = {
    init() {
        const area = DomUtils.getById('quick-note-area');
        area.value = Storage.loadQuickNote();
        if (area.dataset.auto === '1') FieldSizes.fit(area);

        const actions = DomUtils.getById('quick-note-actions');
        if (!actions.firstChild) {
            actions.appendChild(ActionMenu.button([
                { icon: 'copy', label: 'Copiar todo', run: () => this.copy() },
                { icon: 'x', label: 'Limpiar…', danger: true, run: () => this.clear() }
            ], 'Acciones del bloc de notas'));
        }
        area.addEventListener('input', (e) => this.save(e.target.value));
    },

    save(value) {
        Storage.saveQuickNote(value);
    },

    copy() {
        const area = DomUtils.getById('quick-note-area');
        if (!area.value.trim()) return;
        navigator.clipboard.writeText(area.value).then(() => {
            alert('📋 ¡Nota copiada al portapapeles!');
        });
    },

    clear() {
        if (!confirm('¿Limpiar el bloc de notas?')) return;
        const area = DomUtils.getById('quick-note-area');
        area.value = '';
        this.save('');
        if (area.dataset.auto === '1') FieldSizes.fit(area);
    }
};

// ============================================
// FUNCIONES DE GESTOR DE TRABAJO
// ============================================

const TaskManager = {
    initFormHandlers() {
        const form = DomUtils.getById('main-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addItem();
        });

        // Event delegation para selectores
        DomUtils.getById('sel-quarter').addEventListener('click', (e) => {
            if (e.target.classList.contains('clickable-option')) {
                const quarter = parseInt(e.target.dataset.quarter);
                this.changeQuarter(quarter);
            }
        });

        DomUtils.getById('sel-type').addEventListener('click', (e) => {
            if (e.target.classList.contains('clickable-option')) {
                const type = e.target.dataset.type;
                this.changeType(type);
            }
        });

        DomUtils.getById('sel-role').addEventListener('click', (e) => {
            if (e.target.classList.contains('clickable-option')) {
                const role = e.target.dataset.role;
                this.changeRole(role);
            }
        });

        DomUtils.getById('ins-date').addEventListener('change', () => this.syncRemoteFromDate());
    },

    getSelectedDate() {
        const input = DomUtils.getById('ins-date').value;
        return input || Formatters.getLocalTodayISO();
    },

    setTodayDate() {
        DomUtils.getById('ins-date').value = Formatters.getLocalTodayISO();
        this.syncRemoteFromDate();
    },

    setDefaultQuarter() {
        const quarter = Math.floor(new Date().getMonth() / 3) + 1;
        State.currentQuarter = quarter;
        this.updateSelectorUI('sel-quarter', quarter - 1);
    },

    isDateRemote(dateVal) {
        return State.database.some(item => item.date === dateVal && item.remote === true);
    },

    setRemoteDayFlag(dateVal, isRemote) {
        let changed = false;
        State.database.forEach(item => {
            if (item.date === dateVal && item.remote !== isRemote) {
                item.remote = isRemote;
                changed = true;
            }
        });
        if (changed) Storage.saveDatabase(State.database);
        return changed;
    },

    syncRemoteFromDate() {
        const checkbox = DomUtils.getById('ins-remote');
        checkbox.checked = this.isDateRemote(this.getSelectedDate());
    },

    updateRemoteFromToggle() {
        const dateVal = this.getSelectedDate();
        const isRemote = DomUtils.getById('ins-remote').checked;
        if (this.setRemoteDayFlag(dateVal, isRemote)) {
            this.renderAll();
        }
    },

    changeQuarter(q) {
        State.currentQuarter = q;
        this.updateSelectorUI('sel-quarter', q - 1);
        this.renderAll();
    },

    changeType(type) {
        State.currentType = type;
        const types = ['incidencia', 'peticion', 'explotacion'];
        this.updateSelectorUI('sel-type', types.indexOf(type));
        State.currentRole = (type === 'explotacion') ? 'intervenida' : 'generada';
        this.renderRoleSelectors();
    },

    changeRole(role) {
        State.currentRole = role;
        const roles = (State.currentType === 'explotacion') ? ['intervenida'] : ['generada', 'participada', 'revisada'];
        this.updateSelectorUI('sel-role', roles.indexOf(role));
    },

    updateSelectorUI(containerId, index) {
        const btns = DomUtils.queryAll(`#${containerId} .clickable-option`);
        btns.forEach((b, i) => b.classList.toggle('active', i === index));
    },

    renderRoleSelectors() {
        const container = DomUtils.getById('sel-role');
        container.innerHTML = '';

        if (State.currentType === 'explotacion') {
            const btn = DomUtils.createEl('button', {
                class: 'clickable-option active',
                text: 'Intervenida',
                attrs: { 'data-role': 'intervenida', type: 'button' }
            });
            container.appendChild(btn);
        } else {
            const roles = ['generada', 'participada', 'revisada'];
            const labels = { generada: 'Generada', participada: 'Participada', revisada: 'Revisada' };
            roles.forEach(role => {
                const btn = DomUtils.createEl('button', {
                    class: `clickable-option ${State.currentRole === role ? 'active' : ''}`,
                    text: labels[role],
                    attrs: { 'data-role': role, type: 'button' }
                });
                container.appendChild(btn);
            });
        }
    },

    addItem() {
        const dateVal = this.getSelectedDate();
        const descVal = DomUtils.getById('ins-desc').value.trim() || "-";
        const idVal = DomUtils.getById('ins-id').value.trim() || "-";
        const isRemote = DomUtils.getById('ins-remote').checked;

        if (!Validators.isValidDate(dateVal)) {
            alert('Fecha no válida');
            return;
        }

        this.setRemoteDayFlag(dateVal, isRemote);

        const item = {
            id_key: Date.now().toString(),
            date: dateVal,
            type: State.currentType,
            role: State.currentRole,
            ticket: idVal,
            desc: descVal,
            remote: isRemote
        };

        State.database.push(item);
        Storage.saveDatabase(State.database);

        DomUtils.getById('ins-id').value = "";
        DomUtils.getById('ins-desc').value = "";
        this.setTodayDate();
        DomUtils.getById('ins-desc').focus();
        this.renderAll();
    },

    deleteItem(idKey) {
        if (!confirm("¿Eliminar esta actuación?")) return;
        State.database = State.database.filter(item => item.id_key !== idKey);
        Storage.saveDatabase(State.database);
        this.renderAll();
        this.syncRemoteFromDate();
    },

    cloneItem(idKey) {
        const item = State.database.find(i => i.id_key === idKey);
        if (!item) return;
        const todayStr = Formatters.getLocalTodayISO();
        const clone = {
            id_key: Date.now().toString(),
            date: todayStr,
            type: item.type,
            role: item.role,
            ticket: item.ticket,
            desc: item.desc,
            remote: item.remote
        };
        this.setRemoteDayFlag(todayStr, clone.remote);
        State.database.push(clone);
        Storage.saveDatabase(State.database);
        this.renderAll();
        this.syncRemoteFromDate();
    },

    compareItems(a, b) {
        const dateA = new Date((a.date || '1970-01-01') + 'T00:00:00').getTime() || 0;
        const dateB = new Date((b.date || '1970-01-01') + 'T00:00:00').getTime() || 0;
        if (dateB !== dateA) return dateB - dateA;
        return (Number(b.id_key) || 0) - (Number(a.id_key) || 0);
    },

    // Actuaciones del trimestre elegido y del año en curso
    quarterRecords() {
        const targetNums = State.quarterMonths[State.currentQuarter].nums;
        const currentYear = new Date().getFullYear().toString();
        return State.database.filter(item => {
            const parts = item.date.split('-');
            return parts[0] === currentYear && targetNums.includes(parseInt(parts[1]));
        });
    },

    renderAll() {
        const tbody = document.querySelector('#table-body-zone tbody');
        tbody.innerHTML = "";

        const filtered = this.quarterRecords();

        DomUtils.setText(DomUtils.getById('records-count'),
            `${filtered.length} ${filtered.length === 1 ? 'actuación' : 'actuaciones'}`);
        Hero.update();

        if (filtered.length === 0) {
            const tr = DomUtils.createEl('tr');
            const td = DomUtils.createEl('td', {
                text: `No hay actuaciones grabadas en el Trimestre ${State.currentQuarter}.`,
                attrs: { colspan: '6', style: 'text-align:center; color:#64748b; padding:24px;' }
            });
            tr.appendChild(td);
            tbody.appendChild(tr);
            return;
        }

        filtered.sort((a, b) => this.compareItems(a, b));

        const dayCounts = filtered.reduce((acc, item) => {
            acc[item.date] = (acc[item.date] || 0) + 1;
            return acc;
        }, {});

        let currentDay = "";

        filtered.forEach(item => {
            if (item.date !== currentDay) {
                currentDay = item.date;
                const dayCount = dayCounts[item.date] || 0;
                const dayRemoteBadge = this.isDateRemote(item.date)
                    ? '<span class="day-remote-badge">TT</span>'
                    : '';

                const sep = DomUtils.createEl('tr', { class: 'day-separator' });
                sep.innerHTML = `
                    <td colspan="6">
                        <div class="day-separator-inner">
                            <span class="day-left"><span>${Formatters.formatDateLong(item.date)}</span>${dayRemoteBadge}</span>
                            <span class="day-count">${dayCount} ${dayCount === 1 ? 'actuación' : 'actuaciones'}</span>
                        </div>
                    </td>
                `;
                tbody.appendChild(sep);
            }

            const tr = DomUtils.createEl('tr', { class: 'record-row' });

            let shortType = 'inc';
            if (item.type === 'peticion') shortType = 'pet';
            else if (item.type === 'explotacion') shortType = 'exp';

            const typeLabel = shortType === 'inc' ? 'INC' : (shortType === 'pet' ? 'PET' : 'EXP');
            const displayRemoteSuffix = item.remote === true ? " (*)" : "";

            const td1 = DomUtils.createEl('td', { text: Formatters.formatDateDM(item.date) });

            const td2 = DomUtils.createEl('td');
            const badge = DomUtils.createEl('span', {
                class: `badge ${shortType}`,
                text: typeLabel
            });
            td2.appendChild(badge);

            const td3 = DomUtils.createEl('td');
            const roleSpan = DomUtils.createEl('span', {
                class: 'role-text',
                text: Formatters.getRoleLabel(item.role)
            });
            td3.appendChild(roleSpan);

            const td4 = DomUtils.createEl('td');
            const ticketStrong = DomUtils.createEl('strong', { text: item.ticket });
            td4.appendChild(ticketStrong);

            const td5 = DomUtils.createEl('td', { text: item.desc + displayRemoteSuffix });

            const td6 = DomUtils.createEl('td');
            const actionDiv = DomUtils.createEl('div', { class: 'action-cell' });

            const btnEdit = DomUtils.createEl('button', {
                class: 'btn-tbl-action',
                html: Icons.svg('pencil'),
                attrs: { title: 'Editar', type: 'button' }
            });
            btnEdit.addEventListener('click', () => EditModal.open(item.id_key));

            const btnClone = DomUtils.createEl('button', {
                class: 'btn-tbl-action',
                html: Icons.svg('copy'),
                attrs: { title: 'Clonar (fecha hoy)', type: 'button' }
            });
            btnClone.addEventListener('click', () => this.cloneItem(item.id_key));

            const btnDel = DomUtils.createEl('button', {
                class: 'btn-tbl-action btn-tbl-del',
                html: Icons.svg('trash'),
                attrs: { title: 'Eliminar', type: 'button' }
            });
            btnDel.addEventListener('click', () => this.deleteItem(item.id_key));

            actionDiv.appendChild(btnEdit);
            actionDiv.appendChild(btnClone);
            actionDiv.appendChild(btnDel);
            td6.appendChild(actionDiv);

            tr.appendChild(td1);
            tr.appendChild(td2);
            tr.appendChild(td3);
            tr.appendChild(td4);
            tr.appendChild(td5);
            tr.appendChild(td6);

            tbody.appendChild(tr);
        });
    }
};

// ============================================
// MODAL DE EDICIÓN
// ============================================

const EditModal = {
    init() {
        DomUtils.getById('btn-modal-cancel').addEventListener('click', () => this.close());
        DomUtils.getById('btn-modal-save').addEventListener('click', () => this.save());

        DomUtils.queryAll('#edit-type-row button').forEach(btn => {
            btn.addEventListener('click', () => this.setType(btn));
        });

        DomUtils.queryAll('#edit-role-row button').forEach(btn => {
            btn.addEventListener('click', () => this.setRole(btn));
        });
    },

    open(idKey) {
        const item = State.database.find(i => i.id_key === idKey);
        if (!item) return;

        State.editingItemId = idKey;
        DomUtils.getById('edit-date').value = item.date;
        DomUtils.getById('edit-ticket').value = item.ticket === '-' ? '' : item.ticket;
        DomUtils.getById('edit-desc').value = item.desc;
        DomUtils.getById('edit-remote').checked = !!item.remote;

        State.editType = item.type || 'incidencia';
        State.editRole = item.role || 'generada';

        DomUtils.queryAll('#edit-type-row button').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.type === State.editType);
        });

        this.updateRoleButtons();
        DomUtils.getById('editModalOverlay').classList.add('open');
        DomUtils.getById('edit-desc').focus();
    },

    close() {
        DomUtils.getById('editModalOverlay').classList.remove('open');
        State.editingItemId = null;
    },

    setType(btn) {
        State.editType = btn.dataset.type;
        DomUtils.queryAll('#edit-type-row button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.updateRoleButtons();
    },

    updateRoleButtons() {
        const row = DomUtils.getById('edit-role-row');
        if (State.editType === 'explotacion') {
            State.editRole = 'intervenida';
            row.innerHTML = '<button type="button" data-role="intervenida" class="active">Intervenida</button>';
        } else {
            const roles = ['generada', 'participada', 'revisada'];
            const labels = { generada: 'Generada', participada: 'Participada', revisada: 'Revisada' };
            if (roles.indexOf(State.editRole) === -1) State.editRole = 'generada';

            row.innerHTML = '';
            roles.forEach(role => {
                const btn = DomUtils.createEl('button', {
                    class: `${State.editRole === role ? 'active' : ''}`,
                    text: labels[role],
                    attrs: { 'data-role': role, type: 'button' }
                });
                row.appendChild(btn);
            });
        }

        DomUtils.queryAll('#edit-role-row button').forEach(btn => {
            btn.addEventListener('click', () => this.setRole(btn));
        });
    },

    setRole(btn) {
        State.editRole = btn.dataset.role;
        DomUtils.queryAll('#edit-role-row button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    },

    save() {
        if (!State.editingItemId) return;
        const idx = State.database.findIndex(i => i.id_key === State.editingItemId);
        if (idx === -1) return;

        const newDate = DomUtils.getById('edit-date').value;
        if (!Validators.isValidDate(newDate)) {
            alert('La fecha es obligatoria y debe ser válida.');
            return;
        }

        const newTicket = DomUtils.getById('edit-ticket').value.trim() || '-';
        const newDesc = DomUtils.getById('edit-desc').value.trim() || '-';
        const newRemote = DomUtils.getById('edit-remote').checked;

        State.database[idx].date = newDate;
        State.database[idx].type = State.editType;
        State.database[idx].role = State.editRole;
        State.database[idx].ticket = newTicket;
        State.database[idx].desc = newDesc;
        State.database[idx].remote = newRemote;

        TaskManager.setRemoteDayFlag(newDate, newRemote);
        Storage.saveDatabase(State.database);
        this.close();
        TaskManager.renderAll();
        TaskManager.syncRemoteFromDate();
    }
};

// ============================================
// IMPRESIÓN Y REPORTES
// ============================================

const PrintManager = {
    // Gráfica de barras al 100 % con el reparto generadas / participadas / revisadas por tipo.
    // Usa exactamente los mismos totales que el cuadro de indicadores.
    buildParticipationChart(counts) {
        const sum = (type, role) => ['m1', 'm2', 'm3'].reduce((acc, m) => acc + counts[m][type + role], 0);
        const types = [
            { label: 'Incidencias', key: 'inc' },
            { label: 'Peticiones', key: 'pet' }
        ];
        const roles = [
            { label: 'Generadas', key: 'G', fill: '#1f3a5f', text: '#fff' },
            { label: 'Participadas', key: 'P', fill: '#6f87aa', text: '#fff' },
            { label: 'Revisadas', key: 'R', fill: '#c3d0e2', text: '#111' }
        ];
        const width = 700, x0 = 118, barW = width - x0 - 1, rowH = 30, gap = 14;
        let y = 6;
        let svg = '';

        types.forEach(type => {
            const values = roles.map(role => sum(type.key, role.key));
            const total = values.reduce((a, b) => a + b, 0);
            svg += `<text x="${x0 - 10}" y="${y + 13}" font-size="11.5" font-weight="600" text-anchor="end" fill="#222">${type.label}</text>`
                + `<text x="${x0 - 10}" y="${y + 25}" font-size="9" text-anchor="end" fill="#555">${total} en total</text>`;
            if (total === 0) {
                svg += `<rect x="${x0}" y="${y}" width="${barW}" height="${rowH}" fill="none" stroke="#7f8ea3" stroke-dasharray="4 3"/>`
                    + `<text x="${x0 + barW / 2}" y="${y + 19}" font-size="10.5" font-style="italic" text-anchor="middle" fill="#666">sin registros</text>`;
            } else {
                let x = x0;
                values.forEach((value, i) => {
                    if (!value) return;
                    const w = barW * value / total;
                    svg += `<rect x="${x}" y="${y}" width="${w}" height="${rowH}" fill="${roles[i].fill}" stroke="#1f3a5f" stroke-width="0.8"/>`
                        + `<text x="${x + w / 2}" y="${y + 19}" font-size="11" font-weight="700" text-anchor="middle" fill="${roles[i].text}">${value}</text>`;
                    x += w;
                });
            }
            y += rowH + gap;
        });

        roles.forEach((role, i) => {
            svg += `<rect x="${x0 + i * 120}" y="${y + 2}" width="12" height="12" fill="${role.fill}" stroke="#1f3a5f" stroke-width="0.8"/>`
                + `<text x="${x0 + i * 120 + 17}" y="${y + 12}" font-size="10.5" fill="#333">${role.label}</text>`;
        });
        const height = y + 20;

        return `<h3 class="rp-subtitle">Participación por tipo</h3>`
            + `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" font-family="'Segoe UI', Arial, sans-serif">${svg}</svg>`
            + `<p class="rp-note">Reparto de incidencias y peticiones entre generadas, participadas y revisadas (cada barra es el 100 % de su tipo; a la izquierda, el total de cada tipo).</p>`;
    },

    generate(showDetails = true) {
        const cfgWorker = ReportConfig.get('worker');
        const currentYear = new Date().getFullYear().toString();
        const infoQuarter = State.quarterMonths[State.currentQuarter];

        DomUtils.setText(DomUtils.getById('prnt-worker'), cfgWorker);
        DomUtils.setText(DomUtils.getById('prnt-unit'), ReportConfig.get('unit'));
        DomUtils.setText(DomUtils.getById('prnt-period'),
            `TRIMESTRE ${State.currentQuarter} (${infoQuarter.names[0]} - ${infoQuarter.names[2]} ${currentYear})`);
        DomUtils.setText(DomUtils.getById('p-m1'), infoQuarter.names[0]);
        DomUtils.setText(DomUtils.getById('p-m2'), infoQuarter.names[1]);
        DomUtils.setText(DomUtils.getById('p-m3'), infoQuarter.names[2]);

        let counts = {
            m1: { incG: 0, incP: 0, incR: 0, petG: 0, petP: 0, petR: 0, tar: 0 },
            m2: { incG: 0, incP: 0, incR: 0, petG: 0, petP: 0, petR: 0, tar: 0 },
            m3: { incG: 0, incP: 0, incR: 0, petG: 0, petP: 0, petR: 0, tar: 0 }
        };

        let activeQuarterItems = [];

        State.database.forEach(item => {
            const parts = item.date.split('-');
            if (parts[0] !== currentYear) return;

            const mNum = parseInt(parts[1]);
            let mKey = "";
            if (mNum === infoQuarter.nums[0]) mKey = "m1";
            else if (mNum === infoQuarter.nums[1]) mKey = "m2";
            else if (mNum === infoQuarter.nums[2]) mKey = "m3";

            if (!mKey) return;
            activeQuarterItems.push(item);

            if (item.type === 'incidencia') {
                if (item.role === 'generada') counts[mKey].incG++;
                else if (item.role === 'revisada') counts[mKey].incR++;
                else counts[mKey].incP++;
            } else if (item.type === 'peticion') {
                if (item.role === 'generada') counts[mKey].petG++;
                else if (item.role === 'revisada') counts[mKey].petR++;
                else counts[mKey].petP++;
            } else if (item.type === 'explotacion') {
                counts[mKey].tar++;
            }
        });

        for (let i = 1; i <= 3; i++) {
            const k = "m" + i;
            DomUtils.setText(DomUtils.getById(`c-m${i}-inc-g`), counts[k].incG.toString());
            DomUtils.setText(DomUtils.getById(`c-m${i}-inc-p`), counts[k].incP.toString());
            DomUtils.setText(DomUtils.getById(`c-m${i}-inc-r`), counts[k].incR.toString());
            DomUtils.setText(DomUtils.getById(`c-m${i}-pet-g`), counts[k].petG.toString());
            DomUtils.setText(DomUtils.getById(`c-m${i}-pet-p`), counts[k].petP.toString());
            DomUtils.setText(DomUtils.getById(`c-m${i}-pet-r`), counts[k].petR.toString());
            DomUtils.setText(DomUtils.getById(`c-m${i}-tar`), counts[k].tar.toString());
        }

        DomUtils.setText(DomUtils.getById('c-tot-inc-g'),
            (counts.m1.incG + counts.m2.incG + counts.m3.incG).toString());
        DomUtils.setText(DomUtils.getById('c-tot-inc-p'),
            (counts.m1.incP + counts.m2.incP + counts.m3.incP).toString());
        DomUtils.setText(DomUtils.getById('c-tot-inc-r'),
            (counts.m1.incR + counts.m2.incR + counts.m3.incR).toString());
        DomUtils.setText(DomUtils.getById('c-tot-pet-g'),
            (counts.m1.petG + counts.m2.petG + counts.m3.petG).toString());
        DomUtils.setText(DomUtils.getById('c-tot-pet-p'),
            (counts.m1.petP + counts.m2.petP + counts.m3.petP).toString());
        DomUtils.setText(DomUtils.getById('c-tot-pet-r'),
            (counts.m1.petR + counts.m2.petR + counts.m3.petR).toString());
        DomUtils.setText(DomUtils.getById('c-tot-tar'),
            (counts.m1.tar + counts.m2.tar + counts.m3.tar).toString());

        DomUtils.getById('rp-chart').innerHTML = this.buildParticipationChart(counts);

        // Resumen del periodo (se calcula con los mismos datos que el cuadro de indicadores)
        const totalInc = counts.m1.incG + counts.m1.incP + counts.m1.incR + counts.m2.incG + counts.m2.incP + counts.m2.incR + counts.m3.incG + counts.m3.incP + counts.m3.incR;
        const totalPet = counts.m1.petG + counts.m1.petP + counts.m1.petR + counts.m2.petG + counts.m2.petP + counts.m2.petR + counts.m3.petG + counts.m3.petP + counts.m3.petR;
        const totalTar = counts.m1.tar + counts.m2.tar + counts.m3.tar;
        const activeDays = new Set(activeQuarterItems.map(item => item.date));
        const remoteDays = new Set(activeQuarterItems.filter(item => item.remote === true).map(item => item.date));
        DomUtils.setText(DomUtils.getById('rp-total'), activeQuarterItems.length.toString());
        DomUtils.setText(DomUtils.getById('rp-inc'), totalInc.toString());
        DomUtils.setText(DomUtils.getById('rp-pet'), totalPet.toString());
        DomUtils.setText(DomUtils.getById('rp-tar'), totalTar.toString());
        DomUtils.setText(DomUtils.getById('rp-tt'), `${remoteDays.size} / ${activeDays.size}`);

        const detailTitle = DomUtils.getById('print-detail-title');
        const tableZone = DomUtils.getById('print-table-zone');
        detailTitle.style.display = showDetails ? 'block' : 'none';
        tableZone.style.display = showDetails ? 'block' : 'none';
        tableZone.innerHTML = "";

        if (showDetails) {
            DomUtils.setText(detailTitle, `2. Desglose justificativo detallado (${activeQuarterItems.length} ${activeQuarterItems.length === 1 ? 'actuación' : 'actuaciones'})`);
            if (activeQuarterItems.length === 0) {
                tableZone.innerHTML = `<p class="rp-empty">No hay actuaciones detalladas registradas en este trimestre.</p>`;
            } else {
                activeQuarterItems.sort((a, b) => TaskManager.compareItems(a, b));
                let html = `
                    <table class="rp-table rp-detail">
                        <thead>
                            <tr>
                                <th class="c-date">Fecha</th>
                                <th class="c-type">Tipo</th>
                                <th class="c-role">Particip.</th>
                                <th class="c-id">ID</th>
                                <th>Descripción</th>
                            </tr>
                        </thead>
                        <tbody>
                `;

                activeQuarterItems.forEach(item => {
                    let displayType = "Incidencia";
                    if (item.type === 'peticion') displayType = "Petición";
                    else if (item.type === 'explotacion') displayType = "Explotación";

                    const displayRole = Formatters.getRoleLabel(item.role);
                    const displayTicket = (item.ticket && item.ticket !== "-") ? item.ticket : "";
                    const finalDesc = item.remote === true ? `${item.desc} (*)` : item.desc;

                    html += `
                        <tr>
                            <td class="c-date">${Formatters.formatDateDMY(item.date)}</td>
                            <td class="c-type">${displayType}</td>
                            <td class="c-role">${displayRole}</td>
                            <td class="c-id">${Validators.sanitizeText(displayTicket)}</td>
                            <td>${Validators.sanitizeText(finalDesc)}</td>
                        </tr>
                    `;
                });

                html += `</tbody></table>
                    <p class="rp-note"><strong>GEN</strong> generada · <strong>PART</strong> participada · <strong>REV</strong> revisada · <strong>INT</strong> intervenida. <strong>(*)</strong> Actuación realizada en teletrabajo.</p>`;
                tableZone.innerHTML = html;
            }
        }

        const today = new Date();
        const monthName = today.toLocaleString('es-ES', { month: 'long' });
        DomUtils.setText(DomUtils.getById('print-signature-date'),
            `${ReportConfig.get('place') ? 'En ' + ReportConfig.get('place') + ', a' : 'A'} ${today.getDate()} de ${monthName} de ${today.getFullYear()}.`);

        window.print();
    }
};

// ============================================
// BACKUP Y PERSISTENCIA
// ============================================

const Backup = {
    exportFull() {
        const backupObject = {
            version: "panel-tecnico-v2",
            app_version: APP_VERSION,
            timestamp: new Date().toISOString(),
            links: State.linkData,
            widgets: State.widgets,
            quick_note: Storage.loadQuickNote(),
            telework_db: State.database,
            telework_worker_cfg: localStorage.getItem('telework_worker_cfg') || '',
            telework_unit_cfg: localStorage.getItem('telework_unit_cfg') || '',
            telework_place_cfg: localStorage.getItem('telework_place_cfg') || ''
        };

        const blob = new Blob([JSON.stringify(backupObject, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `backup_panel_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
    },

    exportGestor() {
        if (State.database.length === 0) {
            alert("No hay actuaciones para exportar.");
            return;
        }

        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(State.database, null, 2));
        const a = document.createElement('a');
        a.href = dataStr;
        a.download = `copia_seguridad_teletrabajo_${new Date().getFullYear()}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
    },

    import(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                let imported = false;

                if (data.links && data.widgets) {
                    State.linkData = data.links;
                    State.widgets = data.widgets;
                    State.widgets.forEach(widget => {
                        if (widget.type === 'todo') widget.min = false;
                    });
                    Storage.saveLinks(State.linkData);
                    Storage.saveWidgets(State.widgets);
                    imported = true;
                }

                if (data.quick_note !== undefined) {
                    Storage.saveQuickNote(data.quick_note);
                    QuickNotes.init();
                }

                if (data.telework_db && Array.isArray(data.telework_db)) {
                    State.database = data.telework_db;
                    Storage.saveDatabase(State.database);
                    imported = true;
                }

                ['telework_worker_cfg', 'telework_unit_cfg', 'telework_place_cfg'].forEach(key => {
                    if (data[key]) localStorage.setItem(key, data[key]);
                });

                if (Array.isArray(data) && !data.links) {
                    State.database = data;
                    Storage.saveDatabase(State.database);
                    imported = true;
                }

                if (imported) {
                    LinksManager.render();
                    WidgetsManager.render();
                    TaskManager.renderAll();
                    TaskManager.syncRemoteFromDate();
                    alert("✅ Backup importado correctamente!");
                } else {
                    alert("Formato de backup no reconocido.");
                }
            } catch (err) {
                alert("Error al leer el archivo: " + err.message);
            }
        };

        reader.readAsText(file);
        event.target.value = "";
    }
};

// ============================================
// MODAL DE CONFIRMACIÓN DESTRUCTIVA
// ============================================

const DangerModal = {
    pending: null,

    show(title, message, callback) {
        this.pending = callback;
        DomUtils.setText(DomUtils.getById('danger-message'), message);
        DomUtils.getById('dangerModal').classList.add('open');
    },

    close() {
        DomUtils.getById('dangerModal').classList.remove('open');
        this.pending = null;
    },

    confirm() {
        if (this.pending) this.pending();
        this.close();
    },

    init() {
        DomUtils.getById('btn-danger-cancel').addEventListener('click', () => this.close());
        DomUtils.getById('btn-danger-confirm').addEventListener('click', () => this.confirm());
        DomUtils.getById('dangerModal').addEventListener('click', (e) => {
            if (e.target.id === 'dangerModal') this.close();
        });
    }
};

// ============================================
// FUNCIONES DE UTILIDAD
// ============================================

const Utils = {
    toggleCollapsible(headerId, contentId, iconId, key) {
        const header = DomUtils.getById(headerId);
        const content = DomUtils.getById(contentId);
        const icon = DomUtils.getById(iconId);
        const stateKey = 'gob_ui_collapsed_v1';

        const readState = () => {
            try {
                return JSON.parse(localStorage.getItem(stateKey)) || {};
            } catch {
                return {};
            }
        };

        icon.innerHTML = Icons.svg('chev');
        const setCollapsed = (collapsed) => {
            content.classList.toggle('collapsed', collapsed);
            icon.classList.toggle('is-collapsed', collapsed);
            header.setAttribute('aria-expanded', String(!collapsed));
        };

        setCollapsed(content.classList.contains('collapsed'));

        const saved = readState();
        if (typeof saved[key] === 'boolean') setCollapsed(saved[key]);

        header.addEventListener('click', () => {
            const collapsed = !content.classList.contains('collapsed');
            setCollapsed(collapsed);
            const state = readState();
            state[key] = collapsed;
            localStorage.setItem(stateKey, JSON.stringify(state));
        });
    },

    clearQuarter() {
        const message = `Esto eliminará todos los registros del Trimestre ${State.currentQuarter} del año actual. Los datos se perderán permanentemente.`;
        DangerModal.show('Borrar Trimestre', message, () => {
            const targetNums = State.quarterMonths[State.currentQuarter].nums;
            const currentYear = new Date().getFullYear().toString();

            State.database = State.database.filter(item => {
                const parts = item.date.split('-');
                return !(parts[0] === currentYear && targetNums.includes(parseInt(parts[1])));
            });

            Storage.saveDatabase(State.database);
            TaskManager.renderAll();
            TaskManager.syncRemoteFromDate();
            alert('✅ Datos del trimestre eliminados');
        });
    },

    resetAll() {
        const message = 'Esto eliminará TODOS tus datos (actuaciones, notas, enlaces, listas). Esta acción es completamente irreversible.';
        DangerModal.show('Limpiar Todo', message, () => {
            localStorage.clear();
            alert('✅ Sistema limpió. Recargando...');
            location.reload();
        });
    },

    resetLayout() {
        Layout.reset();
    }
};

// ============================================
// TAMAÑO DE CAMPOS AMPLIADOS (se recuerda entre sesiones)
// ============================================

const FieldSizes = {
    QUICK_KEY: 'gob_quick_note_h',

    // Ajusta un textarea a la altura de su texto
    fit(textarea) {
        if (!textarea.offsetParent) return; // oculto: se ajusta al mostrarse
        textarea.style.height = 'auto';
        const extra = textarea.offsetHeight - textarea.clientHeight;
        textarea.style.height = (textarea.scrollHeight + extra) + 'px';
    },

    fitAll() {
        DomUtils.queryAll('textarea[data-auto="1"]').forEach(t => this.fit(t));
    },

    // Avisa con la nueva altura solo cuando el usuario arrastra la esquina inferior derecha.
    // Los cambios de contenido o de ancho (columnas) no cuentan como ajuste manual.
    observe(el, onManual) {
        el.addEventListener('pointerdown', (e) => {
            const rect = el.getBoundingClientRect();
            if (e.clientX < rect.right - 26 || e.clientY < rect.bottom - 26) return;
            const startH = Math.round(rect.height);
            window.addEventListener('pointerup', () => {
                if (!el.offsetParent) return;
                const h = Math.round(el.getBoundingClientRect().height);
                if (h > 0 && Math.abs(h - startH) >= 2) onManual(h);
            }, { once: true });
        });

        // Si cambia el ancho, los campos automáticos se reajustan al texto
        if (window.ResizeObserver && el.tagName === 'TEXTAREA') {
            let lastW = null;
            new ResizeObserver(() => {
                if (!el.offsetParent) return;
                const w = Math.round(el.getBoundingClientRect().width);
                if (lastW !== null && w !== lastW && el.dataset.auto === '1') this.fit(el);
                lastW = w;
            }).observe(el);
        }
    },

    initQuickNote() {
        NoteBox.bind(DomUtils.getById('quick-note-box'), DomUtils.getById('quick-note-header'), () => this.fitAll());
        const area = DomUtils.getById('quick-note-area');
        const saved = parseInt(localStorage.getItem(this.QUICK_KEY), 10);
        if (saved > 0) {
            area.style.height = saved + 'px';
        } else {
            area.dataset.auto = '1';
            this.fit(area);
        }
        area.addEventListener('input', () => {
            if (area.dataset.auto === '1') this.fit(area);
        });
        this.observe(area, (h) => {
            delete area.dataset.auto;
            localStorage.setItem(this.QUICK_KEY, String(h));
        });
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.fitAll());
    },

    reset() {
        localStorage.removeItem(this.QUICK_KEY);
        const area = DomUtils.getById('quick-note-area');
        area.dataset.auto = '1';
        this.fit(area);
        State.widgets.forEach(widget => delete widget.h);
        WidgetsManager.render();
    }
};

// ============================================
// APARTADOS VISIBLES Y ANCHO DE COLUMNAS
// ============================================

const Layout = {
    PANELS_KEY: 'gob_panels_v1',
    PANELS: ['links', 'gestor', 'widgets'],
    DEFAULT_WIDTHS: { wLinks: '40%', wWidgets: '24%' },
    visible: { links: true, gestor: true, widgets: true },
    widths: { wLinks: '40%', wWidgets: '24%' },
    drag: null,

    init() {
        this.els = {
            links: DomUtils.getById('colLinks'),
            gestor: DomUtils.getById('colGestor'),
            widgets: DomUtils.getById('colWidgets')
        };
        this.resizer1 = DomUtils.getById('resizer1');
        this.resizer2 = DomUtils.getById('resizer2');
        this.container = DomUtils.getById('workspaceContainer');

        try {
            const savedPanels = JSON.parse(localStorage.getItem(this.PANELS_KEY));
            if (savedPanels && this.PANELS.some(p => savedPanels[p])) {
                this.PANELS.forEach(p => {
                    if (typeof savedPanels[p] === 'boolean') this.visible[p] = savedPanels[p];
                });
            }
        } catch { /* valores por defecto */ }

        const savedWidths = Storage.loadColumnWidths();
        if (savedWidths && savedWidths.wLinks && savedWidths.wWidgets) {
            this.widths = { wLinks: savedWidths.wLinks, wWidgets: savedWidths.wWidgets };
        }

        DomUtils.queryAll('[data-panel-toggle]').forEach(btn => {
            btn.addEventListener('click', () => this.toggle(btn.dataset.panelToggle));
        });

        this.resizer1.addEventListener('mousedown', () => this.startDrag('r1', this.resizer1));
        this.resizer2.addEventListener('mousedown', () => this.startDrag('r2', this.resizer2));
        window.addEventListener('mousemove', (e) => this.onMove(e));
        window.addEventListener('mouseup', () => this.endDrag());
        window.addEventListener('resize', () => this.apply());
        this.resizer1.addEventListener('dblclick', () => this.reset());
        this.resizer2.addEventListener('dblclick', () => this.reset());

        this.apply();
    },

    // Asegura que un panel se vea (en móvil lo muestra como panel activo)
    reveal(panel) {
        if (window.innerWidth <= 1080) {
            this.mobilePanel = panel;
        } else if (!this.visible[panel]) {
            this.visible = { ...this.visible, [panel]: true };
            localStorage.setItem(this.PANELS_KEY, JSON.stringify(this.visible));
        }
        this.apply();
        FieldSizes.fitAll();
    },

    toggle(panel) {
        if (window.innerWidth <= 1080) {
            this.mobilePanel = panel;
            this.apply();
            return;
        }
        const next = { ...this.visible, [panel]: !this.visible[panel] };
        if (!this.PANELS.some(p => next[p])) return; // siempre queda uno visible
        this.visible = next;
        localStorage.setItem(this.PANELS_KEY, JSON.stringify(this.visible));
        this.apply();
        FieldSizes.fitAll();
    },

    // Reparte el espacio: el Gestor ocupa el sobrante; si está oculto, lo hace el primer panel visible
    apply() {
        const wide = window.innerWidth > 1080;
        const eff = wide ? this.visible : { links: false, gestor: false, widgets: false, [this.mobilePanel || 'gestor']: true };
        const shown = this.PANELS.filter(p => eff[p]);
        const flexPanel = this.visible.gestor ? 'gestor' : shown[0];
        this.eff = eff;

        this.PANELS.forEach(p => {
            const el = this.els[p];
            el.classList.toggle('panel-hidden', !eff[p]);
            if (!eff[p] || !wide) {
                el.style.width = '';
                el.style.flex = '';
            } else if (p === flexPanel) {
                el.style.width = '';
                el.style.flex = p === 'gestor' ? '1 1 420px' : '1';
            } else {
                const w = p === 'links' ? this.widths.wLinks : this.widths.wWidgets;
                el.style.width = w;
                el.style.flex = '0 1 ' + w;
            }
        });

        const v = this.visible;
        this.resizer1.classList.toggle('panel-hidden', !(v.links && (v.gestor || v.widgets)));
        this.resizer2.classList.toggle('panel-hidden', !(v.gestor && v.widgets));

        DomUtils.queryAll('[data-panel-toggle]').forEach(btn => {
            const on = eff[btn.dataset.panelToggle];
            btn.classList.toggle('active', on);
            btn.setAttribute('aria-pressed', String(on));
        });

        Hero.update();
    },

    startDrag(which, handle) {
        this.drag = { which, handle };
        handle.classList.add('is-dragging');
        document.body.style.cursor = 'col-resize';
    },

    onMove(e) {
        if (!this.drag) return;
        const rect = this.container.getBoundingClientRect();

        if (this.drag.which === 'r1') {
            if (this.visible.gestor) {
                const w = e.clientX - rect.left;
                if (w > 220 && w < rect.width - 500) this.widths.wLinks = w + 'px';
            } else {
                // Enlaces + Notas: el borde mueve el ancho de las notas
                const w = rect.right - e.clientX;
                if (w > 180 && w < rect.width - 300) this.widths.wWidgets = w + 'px';
            }
        } else {
            const w = rect.right - e.clientX;
            if (w > 180 && w < rect.width - 500) this.widths.wWidgets = w + 'px';
        }
        this.apply();
    },

    endDrag() {
        if (!this.drag) return;
        this.drag.handle.classList.remove('is-dragging');
        this.drag = null;
        document.body.style.cursor = '';
        Storage.saveColumnWidths(this.widths);
    },

    reset() {
        this.widths = { ...this.DEFAULT_WIDTHS };
        localStorage.removeItem('gob_column_widths_v2');
        this.apply();
        FieldSizes.reset();
    }
};

// ============================================
// TEMAS DE COLOR
// ============================================

const Theme = {
    KEY: 'gob_theme_v1',
    DEFAULT: 'aurora',

    // Cada familia tiene versión oscura y clara: [id, nombre, color de fondo, color de acento].
    // Grafito solo existe en oscuro.
    FAMILIES: [
        { dark: ['aurora', 'Aurora', '#0b0d1e', '#8b5cf6'], light: null },
        { dark: ['dark', 'Noche', '#0f1419', '#3b82f6'], light: ['light', 'Claro', '#ffffff', '#2563eb'] },
        { dark: ['midnight', 'Medianoche', '#0c1230', '#6366f1'], light: ['midnight-light', 'Medianoche', '#ffffff', '#4f46e5'] },
        { dark: ['ocean', 'Océano', '#0a1e2e', '#0ea5e9'], light: ['ocean-light', 'Océano', '#ffffff', '#0e7490'] },
        { dark: ['sky-dark', 'Cielo', '#0d1e2e', '#38bdf8'], light: ['sky', 'Cielo', '#ffffff', '#0284c7'] },
        { dark: ['forest', 'Bosque', '#0b1b12', '#22c55e'], light: ['forest-light', 'Bosque', '#ffffff', '#15803d'] },
        { dark: ['mint-dark', 'Menta', '#0b1f1a', '#2dd4bf'], light: ['mint', 'Menta', '#ffffff', '#0d9488'] },
        { dark: ['sunset', 'Atardecer', '#1f130c', '#f97316'], light: ['sunset-light', 'Atardecer', '#ffffff', '#c2410c'] },
        { dark: ['violet', 'Violeta', '#150d24', '#a855f7'], light: ['violet-light', 'Violeta', '#ffffff', '#7e22ce'] },
        { dark: ['sakura-dark', 'Sakura', '#240b1b', '#f472b6'], light: ['sakura', 'Sakura', '#ffffff', '#db2777'] },
        { dark: ['ruby', 'Rubí', '#1c0b11', '#e11d48'], light: ['ruby-light', 'Rubí', '#ffffff', '#be123c'] },
        { dark: ['nord', 'Nord', '#2e3440', '#88c0d0'], light: ['nord-light', 'Nord', '#ffffff', '#506f99'] },
        { dark: ['dracula', 'Drácula', '#282a36', '#bd93f9'], light: ['dracula-light', 'Drácula', '#fffdf6', '#644ac9'] },
        { dark: ['solarized', 'Solarized', '#002b36', '#268bd2'], light: ['solarized-light', 'Solarized', '#fdf6e3', '#1f78b4'] },
        { dark: ['gruvbox', 'Gruvbox', '#282828', '#fabd2f'], light: ['gruvbox-light', 'Gruvbox', '#fbf1c7', '#9a6210'] },
        { dark: ['coffee', 'Café', '#1d1611', '#d4a373'], light: ['coffee-light', 'Café', '#fffaf4', '#8a5a2b'] },
        { dark: ['sand-dark', 'Arena', '#1e1810', '#f59e0b'], light: ['sand', 'Arena', '#fffdf8', '#b45309'] },
        { dark: ['slate', 'Pizarra', '#171b21', '#94a3b8'], light: ['slate-light', 'Pizarra', '#ffffff', '#475569'] },
        { dark: ['graphite', 'Grafito', '#141416', '#e4e4e7'], light: null }
    ],

    mode: 'dark',

    all() {
        return this.FAMILIES.flatMap(f => [f.dark, f.light].filter(Boolean));
    },

    familyOf(id) {
        return this.FAMILIES.find(f => (f.dark && f.dark[0] === id) || (f.light && f.light[0] === id));
    },

    modeOf(id) {
        const family = this.familyOf(id);
        return family && family.light && family.light[0] === id ? 'light' : 'dark';
    },

    build() {
        const container = DomUtils.getById('themeGrid');
        const mode = DomUtils.createEl('div', { class: 'theme-mode', attrs: { role: 'radiogroup', 'aria-label': 'Modo de color' } });
        [['dark', '🌙 Oscuro'], ['light', '☀️ Claro']].forEach(([value, label]) => {
            const btn = DomUtils.createEl('button', {
                class: 'theme-mode-btn',
                text: label,
                attrs: { type: 'button', role: 'radio', 'aria-checked': 'false', 'data-theme-mode': value }
            });
            btn.addEventListener('click', () => this.setMode(value));
            mode.appendChild(btn);
        });
        container.appendChild(mode);
        const grid = DomUtils.createEl('div', { class: 'theme-grid', id: 'themeOptions' });
        ['dark', 'light'].forEach(modeName => {
            this.FAMILIES.forEach(family => {
                const entry = family[modeName];
                if (!entry) return;
                const [id, name, sw1, sw2] = entry;
                const btn = DomUtils.createEl('button', {
                    class: 'theme-option',
                    attrs: {
                        type: 'button', role: 'radio', 'aria-checked': 'false',
                        'data-theme-option': id, 'data-theme-for': modeName, title: name
                    }
                });
                const sw = DomUtils.createEl('span', { class: 'theme-swatch', attrs: { 'aria-hidden': 'true' } });
                sw.style.setProperty('--sw1', sw1);
                sw.style.setProperty('--sw2', sw2);
                btn.appendChild(sw);
                btn.appendChild(DomUtils.createEl('span', { text: name }));
                btn.addEventListener('click', () => this.apply(id));
                grid.appendChild(btn);
            });
        });
        container.appendChild(grid);
    },

    // Todas las opciones existen siempre; solo se muestran las del modo activo
    renderOptions() {
        DomUtils.queryAll('[data-theme-option]').forEach(btn => {
            btn.hidden = btn.dataset.themeFor !== this.mode;
        });
    },

    // Cambia entre oscuro y claro conservando la familia de colores
    setMode(mode) {
        const current = document.documentElement.getAttribute('data-theme') || this.DEFAULT;
        const family = this.familyOf(current);
        const target = family && family[mode] ? family[mode][0] : (mode === 'light' ? 'light' : 'dark');
        this.apply(target);
    },

    init() {
        this.build();

        let saved = this.DEFAULT;
        try {
            saved = localStorage.getItem(this.KEY) || this.DEFAULT;
        } catch { /* tema por defecto */ }
        this.apply(saved, false);
    },

    apply(name, persist = true) {
        if (!this.all().some(t => t[0] === name)) name = this.DEFAULT;

        this.mode = this.modeOf(name);
        document.documentElement.setAttribute('data-theme', name);
        document.documentElement.setAttribute('data-mode', this.mode);
        this.renderOptions();

        DomUtils.queryAll('[data-theme-option]').forEach(btn => {
            const on = btn.dataset.themeOption === name;
            btn.classList.toggle('active', on);
            btn.setAttribute('aria-checked', String(on));
        });
        DomUtils.queryAll('[data-theme-mode]').forEach(btn => {
            const on = btn.dataset.themeMode === this.mode;
            btn.classList.toggle('active', on);
            btn.setAttribute('aria-checked', String(on));
        });

        if (persist) {
            try {
                localStorage.setItem(this.KEY, name);
            } catch { /* sin almacenamiento */ }
        }
    }
};

// ============================================
// MENÚ "MÁS" (⋯)
// ============================================

const MoreMenu = {
    init() {
        const moreMenu = DomUtils.getById('dangerMenu');
        const btnMenu = DomUtils.getById('btn-menu-danger');
        const setMenu = (open) => {
            moreMenu.hidden = !open;
            btnMenu.setAttribute('aria-expanded', String(open));
        };

        btnMenu.addEventListener('click', () => setMenu(moreMenu.hidden));
        moreMenu.addEventListener('click', (e) => {
            if (e.target.closest('[data-menu-close]')) setMenu(false);
        });
        document.addEventListener('click', (e) => {
            if (!moreMenu.hidden && !btnMenu.contains(e.target) && !moreMenu.contains(e.target)) setMenu(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !moreMenu.hidden) {
                setMenu(false);
                btnMenu.focus();
            }
        });

        DomUtils.getById('btn-clear-quarter-menu').addEventListener('click', () => Utils.clearQuarter());
        DomUtils.getById('btn-reset-all-menu').addEventListener('click', () => Utils.resetAll());
    }
};

// ============================================
// RESUMEN DEL DÍA (cabecera con saludo y cifras)
// Solo cuenta lo que se ve: un apartado oculto o minimizado no aparece aquí.
// ============================================

const Hero = {
    introDone: false,

    stats() {
        const eff = Layout.eff || Layout.visible;
        const out = { tasks: null, records: null };

        // Tareas: panel Notas visible y listas sin minimizar
        if (eff.widgets) {
            const lists = State.widgets.filter(w => w.type === 'todo' && !WidgetsManager.collapsedTodos.has(w));
            const s = { total: 0, done: 0, late: 0, today: 0 };
            lists.forEach(w => w.tasks.forEach(task => {
                s.total++;
                if (task.d) { s.done++; return; }
                if (!task.due) return;
                const n = TodoUtil.diffDays(task.due);
                if (n < 0) s.late++;
                else if (n === 0) s.today++;
            }));
            if (s.total) out.tasks = s;
        }

        // Actuaciones: Gestor visible y sección Actuaciones sin minimizar
        const content = DomUtils.getById('actuaciones-collapsible');
        if (eff.gestor && content && !content.classList.contains('collapsed')) {
            const week = [];
            for (let i = 6; i >= 0; i--) {
                const day = TodoUtil.addDays(-i);
                week.push(State.database.filter(item => item.date === day).length);
            }
            out.records = { count: TaskManager.quarterRecords().length, quarter: State.currentQuarter, week };
        }
        return out;
    },

    greeting() {
        const h = new Date().getHours();
        let text = h < 13 ? 'Buenos días' : (h < 21 ? 'Buenas tardes' : 'Buenas noches');
        const raw = localStorage.getItem(ReportConfig.KEYS.worker);
        const first = raw ? raw.split(' - ')[0].trim().split(/\s+/)[0] : '';
        if (first) text += ', ' + first;
        return text;
    },

    update() {
        const el = DomUtils.getById('hero');
        if (!el) return;
        const s = this.stats();
        if (!s.tasks && !s.records) {
            el.hidden = true;
            el.replaceChildren();
            return;
        }
        el.hidden = false;
        el.classList.toggle('intro', !this.introDone);
        this.introDone = true;

        // Saludo (con anillo de progreso si hay tareas a la vista)
        const greet = DomUtils.createEl('div', { class: 'hero-card hero-greet' });
        if (s.tasks) {
            const pct = Math.round(s.tasks.done * 100 / s.tasks.total);
            const ring = DomUtils.createEl('div', {
                class: 'hero-ring',
                attrs: { role: 'img', 'aria-label': `${s.tasks.done} de ${s.tasks.total} tareas hechas` }
            });
            ring.style.setProperty('--v', pct);
            ring.appendChild(DomUtils.createEl('span', { text: `${s.tasks.done}/${s.tasks.total}` }));
            ring.appendChild(DomUtils.createEl('small', { text: 'HECHAS' }));
            greet.appendChild(ring);
        }
        const text = DomUtils.createEl('div', { class: 'hero-text' });
        text.appendChild(DomUtils.createEl('h1', { text: this.greeting() }));
        const date = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
        const p = DomUtils.createEl('p');
        p.appendChild(document.createTextNode(date.charAt(0).toUpperCase() + date.slice(1)));
        if (s.tasks) {
            const pending = s.tasks.total - s.tasks.done;
            p.appendChild(document.createTextNode(' · '));
            if (pending) {
                p.appendChild(DomUtils.createEl('b', { text: `${pending} ${pending === 1 ? 'tarea' : 'tareas'}` }));
                p.appendChild(document.createTextNode(pending === 1 ? ' pendiente' : ' pendientes'));
            } else {
                p.appendChild(DomUtils.createEl('b', { text: '¡Todo al día!' }));
            }
        }
        text.appendChild(p);
        greet.appendChild(text);

        // Cifras
        const kpis = DomUtils.createEl('div', { class: 'hero-kpis' });
        const kpi = (cls, label, value) => {
            const card = DomUtils.createEl('div', { class: 'hero-card hero-kpi ' + cls });
            card.appendChild(DomUtils.createEl('small', { text: label }));
            card.appendChild(DomUtils.createEl('div', { class: 'hero-n', text: String(value) }));
            return card;
        };
        if (s.tasks) {
            kpis.appendChild(kpi('k-late' + (s.tasks.late ? ' on' : ''), 'Vencidas', s.tasks.late));
            kpis.appendChild(kpi('k-today' + (s.tasks.today ? ' on' : ''), 'Para hoy', s.tasks.today));
        }
        if (s.records) {
            const card = kpi('k-rec', `Actuaciones T${s.records.quarter}`, s.records.count);
            const spark = DomUtils.createEl('div', { class: 'hero-spark', attrs: { 'aria-hidden': 'true', title: 'Actuaciones de los últimos 7 días' } });
            const max = Math.max(1, ...s.records.week);
            s.records.week.forEach((n, i) => {
                const bar = DomUtils.createEl('i');
                bar.style.height = Math.max(5, Math.round(n * 38 / max)) + 'px';
                if (!n) bar.className = 'zero';
                bar.style.animationDelay = (i * 0.06) + 's';
                spark.appendChild(bar);
            });
            card.appendChild(spark);
            kpis.appendChild(card);
        }

        el.replaceChildren(greet, kpis);
    }
};

// ============================================
// BUSCADOR GLOBAL (Ctrl+K)
// Busca en los apartados visibles; al elegir un resultado minimizado, lo expande.
// ============================================

const Palette = {
    ACTIONS: [
        { label: 'Guardar copia de seguridad', icon: 'download', run: () => Backup.exportFull() },
        { label: 'Imprimir resumen del trimestre', icon: 'printer', run: () => PrintManager.generate(false) },
        { label: 'Imprimir informe completo', icon: 'file', run: () => PrintManager.generate(true) }
    ],
    rows: [],
    sel: 0,

    init() {
        this.overlay = DomUtils.getById('paletteOverlay');
        this.input = DomUtils.getById('palette-input');
        this.list = DomUtils.getById('palette-results');
        DomUtils.getById('btn-search').addEventListener('click', () => this.open());
        this.overlay.addEventListener('mousedown', (e) => { if (e.target === this.overlay) this.close(); });
        this.input.addEventListener('input', () => this.render());
        this.input.addEventListener('keydown', (e) => this.onKey(e));
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (this.overlay.hidden) this.open(); else this.close();
            } else if (e.key === 'Escape' && !this.overlay.hidden) {
                this.close();
            }
        });
    },

    open() {
        ActionMenu.close();
        this.prevFocus = document.activeElement;
        this.overlay.hidden = false;
        this.input.value = '';
        this.render();
        this.input.focus();
    },

    close() {
        this.overlay.hidden = true;
        if (this.prevFocus && this.prevFocus.focus) this.prevFocus.focus();
    },

    onKey(e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            if (!this.rows.length) return;
            this.sel = (this.sel + (e.key === 'ArrowDown' ? 1 : -1) + this.rows.length) % this.rows.length;
            this.paintSelection();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            this.run(this.rows[this.sel]);
        }
    },

    run(row) {
        if (!row) return;
        this.close();
        row.run();
    },

    // Resalta la coincidencia dentro del texto
    highlight(text, q) {
        const frag = document.createDocumentFragment();
        const i = q ? TodoUtil.norm(text).indexOf(q) : -1;
        if (i < 0) {
            frag.appendChild(document.createTextNode(text));
            return frag;
        }
        frag.appendChild(document.createTextNode(text.slice(0, i)));
        frag.appendChild(DomUtils.createEl('mark', { text: text.slice(i, i + q.length) }));
        frag.appendChild(document.createTextNode(text.slice(i + q.length)));
        return frag;
    },

    collect(query) {
        const eff = Layout.eff || Layout.visible;
        const q = TodoUtil.norm(query.trim());
        const words = q.split(/\s+/).filter(Boolean);
        const match = (text) => words.every(w => TodoUtil.norm(text).includes(w));
        const groups = [];
        const add = (label, rows) => { if (rows.length) groups.push({ label, rows: rows.slice(0, 6) }); };
        const lists = eff.widgets ? State.widgets.filter(w => w.type === 'todo') : [];

        if (words.length) {
            // Tareas
            const tasks = [];
            lists.forEach(widget => widget.tasks.forEach(task => {
                const inTitle = match(task.t + ' ' + (task.g || ''));
                const subText = (task.s || []).map(x => x.t).join('\n');
                const noteText = [task.n || '', subText].filter(Boolean).join('\n');
                if (!inTitle && !(noteText && match(noteText))) return;
                let hint = TodoUtil.chips(task, !!task.d).map(c => c.text).join(' · ') || widget.title;
                if (!inTitle) {
                    const line = noteText.split(/\r?\n/).find(l => match(l)) || '';
                    hint = (task.n && match(task.n) ? '📝 ' : '↳ ') + (line.length > 60 ? line.slice(0, 59) + '…' : line);
                }
                tasks.push({ icon: 'listcheck', title: task.t, hint, done: !!task.d, run: () => this.goTask(widget, task) });
            }));
            tasks.sort((a, b) => a.done - b.done);
            add('Tareas', tasks);

            // Actuaciones del año en curso
            if (eff.gestor) {
                const year = String(new Date().getFullYear());
                const labels = { incidencia: 'Incidencia', peticion: 'Petición', explotacion: 'Explotación' };
                const records = State.database
                    .filter(item => item.date.startsWith(year) && match(`${item.desc || ''} ${item.ticket || ''} ${labels[item.type] || ''}`))
                    .sort((a, b) => b.date.localeCompare(a.date))
                    .map(item => ({
                        icon: 'clipboard',
                        title: item.desc || ('#' + item.ticket),
                        hint: `${Formatters.formatDateDM(item.date)} · ${labels[item.type] || item.type}${item.ticket ? ' · ' + item.ticket : ''}`,
                        run: () => this.goRecord(item)
                    }));
                add('Actuaciones', records);
            }

            // Enlaces
            if (eff.links) {
                const links = [];
                State.linkData.forEach(cat => cat.links.forEach(link => {
                    if (!match(link.n + ' ' + cat.title)) return;
                    links.push({
                        icon: 'link', title: link.n, hint: cat.title,
                        run: () => { if (Validators.isValidUrl(link.u)) window.open(link.u, '_blank', 'noopener,noreferrer'); }
                    });
                }));
                add('Enlaces', links);
            }

            // Notas
            if (eff.widgets) {
                const notes = [];
                const snippet = (text) => {
                    const line = text.split(/\r?\n/).find(l => match(l)) || '';
                    return line.length > 70 ? line.slice(0, 69) + '…' : line;
                };
                State.widgets.forEach(widget => {
                    if (widget.type !== 'note' || !match(widget.title + ' ' + (widget.content || ''))) return;
                    notes.push({ icon: 'note', title: widget.title, hint: snippet(widget.content || ''), run: () => this.goNote(widget) });
                });
                const quick = Storage.loadQuickNote();
                if (match(quick)) notes.push({ icon: 'note', title: 'Bloc de notas', hint: snippet(quick), run: () => this.goQuickNote() });
                add('Notas', notes);
            }
        }

        // Acciones
        const actions = [];
        if (words.length && lists.length) {
            actions.push({
                icon: 'plus', title: `Nueva tarea: «${query.trim()}»`, hint: `en ${lists[0].title}`, action: true,
                run: () => {
                    if (WidgetsManager.addTasks(lists[0], [query])) {
                        WidgetsManager.render();
                        Toast.show('Tarea añadida');
                    }
                }
            });
        }
        this.ACTIONS.filter(a => match(a.label)).forEach(a => actions.push({ icon: a.icon, title: a.label, hint: '', action: true, run: a.run }));
        add('Acciones', actions);
        return { groups, q };
    },

    render() {
        const { groups, q } = this.collect(this.input.value);
        this.rows = [];
        this.list.replaceChildren();
        if (!groups.length) {
            this.list.appendChild(DomUtils.createEl('div', { class: 'palette-empty', text: `Sin resultados para «${this.input.value.trim()}»` }));
            return;
        }
        groups.forEach(group => {
            this.list.appendChild(DomUtils.createEl('div', { class: 'palette-group', text: group.label }));
            group.rows.forEach(row => {
                const idx = this.rows.length;
                this.rows.push(row);
                const el = DomUtils.createEl('div', { class: 'palette-row' + (row.done ? ' is-done' : ''), attrs: { role: 'option', id: 'pal-' + idx } });
                el.appendChild(DomUtils.createEl('span', { class: 'pr-ic', html: Icons.svg(row.icon) }));
                const title = DomUtils.createEl('span', { class: 'pr-title' });
                title.appendChild(row.action ? document.createTextNode(row.title) : this.highlight(row.title, q));
                el.appendChild(title);
                if (row.hint) el.appendChild(DomUtils.createEl('small', { class: 'pr-hint', text: row.hint }));
                el.addEventListener('mousemove', () => { if (this.sel !== idx) { this.sel = idx; this.paintSelection(); } });
                el.addEventListener('click', () => this.run(row));
                this.list.appendChild(el);
            });
        });
        this.sel = 0;
        this.paintSelection();
    },

    paintSelection() {
        this.list.querySelectorAll('.palette-row').forEach((el, i) => {
            const on = i === this.sel;
            el.classList.toggle('sel', on);
            el.setAttribute('aria-selected', String(on));
            if (on) {
                el.scrollIntoView({ block: 'nearest' });
                this.input.setAttribute('aria-activedescendant', el.id);
            }
        });
    },

    // Destaca un elemento unos instantes y lo lleva a la vista
    flash(el) {
        if (!el) return;
        el.scrollIntoView({ block: 'center', behavior: 'smooth' });
        el.classList.add('flash');
        setTimeout(() => el.classList.remove('flash'), 1800);
    },

    goTask(widget, task) {
        WidgetsManager.collapsedTodos.delete(widget);
        WidgetsManager.filters.delete(widget);
        WidgetsManager.render();
        const row = [...document.querySelectorAll('.todo-box .todo-item')]
            .find(li => { const t = li.querySelector('.todo-text'); return t && t.textContent === task.t; });
        this.flash(row);
    },

    goRecord(item) {
        const month = parseInt(item.date.split('-')[1], 10);
        const content = DomUtils.getById('actuaciones-collapsible');
        if (content.classList.contains('collapsed')) DomUtils.getById('actuaciones-header').click();
        TaskManager.changeQuarter(Math.floor((month - 1) / 3) + 1);
        const row = [...document.querySelectorAll('tr.record-row')]
            .find(tr => (item.desc && tr.textContent.includes(item.desc)) || (item.ticket && tr.textContent.includes(item.ticket)));
        this.flash(row);
    },

    goNote(widget) {
        widget.min = false;
        WidgetsManager.render();
        const box = [...document.querySelectorAll('.note-box')]
            .find(b => { const t = b.querySelector('.note-title-text'); return t && t.textContent === widget.title; });
        this.flash(box);
    },

    goQuickNote() {
        const box = DomUtils.getById('quick-note-box');
        if (box.classList.contains('collapsed')) DomUtils.getById('quick-note-header').click();
        this.flash(box);
        DomUtils.getById('quick-note-area').focus({ preventScroll: true });
    }
};

// ============================================
// EFECTOS VISUALES (aurora, cristal, animaciones)
// ============================================

const Fx = {
    KEY: 'gob_fx_v1',

    init() {
        DomUtils.getById('btn-fx').addEventListener('click', () => {
            const off = document.documentElement.getAttribute('data-fx') !== 'off';
            if (off) document.documentElement.setAttribute('data-fx', 'off');
            else document.documentElement.removeAttribute('data-fx');
            try { localStorage.setItem(this.KEY, off ? 'off' : 'on'); } catch { /* sin almacenamiento */ }
            this.render();
        });
        this.render();
    },

    render() {
        const on = document.documentElement.getAttribute('data-fx') !== 'off';
        DomUtils.getById('btn-fx').setAttribute('aria-pressed', String(on));
        DomUtils.setText(DomUtils.getById('btn-fx-text'), 'Efectos visuales: ' + (on ? 'completos' : 'reducidos'));
    }
};

// ============================================
// INICIALIZACIÓN
// ============================================

// Un fallo en un componente no debe dejar sin funcionar al resto
const run = (fn) => {
    try {
        fn();
    } catch (err) {
        console.error(err);
    }
};

document.addEventListener('DOMContentLoaded', async () => {
    // El menú "⋯" se activa primero, antes de cargar datos
    run(() => Icons.apply());
    run(() => ActionMenu.init());
    run(() => MoreMenu.init());
    run(() => LinksManager.initModal());

    // Cargar estado global
    State.database = Storage.loadDatabase();
    State.linkData = Storage.loadLinks() || await Storage.loadDefaultLinks();
    State.widgets = Storage.loadWidgets();

    DomUtils.setText(DomUtils.getById('app-version'), 'v' + APP_VERSION);

    // Inicializar componentes
    run(() => LinksManager.render());
    run(() => WidgetsManager.render());
    run(() => QuickNotes.init());
    run(() => TaskManager.initFormHandlers());
    run(() => TaskManager.setTodayDate());
    run(() => TaskManager.setDefaultQuarter());
    run(() => TaskManager.renderRoleSelectors());
    run(() => TaskManager.renderAll());
    run(() => EditModal.init());
    run(() => Layout.init());
    run(() => Theme.init());
    run(() => FieldSizes.initQuickNote());
    run(() => Palette.init());
    run(() => Fx.init());
    run(() => Icons.apply());
    run(() => Hero.update());

    // Inicializar modal destructivo
    DangerModal.init();

    run(() => {
        // Event listeners para botones globales
        DomUtils.getById('btn-save-backup').addEventListener('click', () => Backup.exportFull());
        DomUtils.getById('btn-load-backup').addEventListener('click', () =>
            DomUtils.getById('global-import-input').click());
        DomUtils.getById('global-import-input').addEventListener('change', (e) => Backup.import(e));
        DomUtils.getById('btn-new-note').addEventListener('click', () => WidgetsManager.create('note'));
        DomUtils.getById('btn-new-todo').addEventListener('click', () => WidgetsManager.create('todo'));
        DomUtils.getById('btn-reset-layout').addEventListener('click', () => Utils.resetLayout());
        DomUtils.getById('btn-reload').addEventListener('click', () => location.reload());
        DomUtils.getById('btn-report-config').addEventListener('click', () => ReportConfig.edit());

        // Event listeners para gestor
        DomUtils.getById('btn-export-json').addEventListener('click', () => Backup.exportGestor());
        DomUtils.getById('btn-print-summary').addEventListener('click', () => PrintManager.generate(false));
        DomUtils.getById('btn-print-full').addEventListener('click', () => PrintManager.generate(true));

        // Event listeners para modal
        DomUtils.getById('ins-remote').addEventListener('change', () => TaskManager.updateRemoteFromToggle());

        // Collapsibles
        Utils.toggleCollapsible('actuaciones-header', 'actuaciones-collapsible', 'actuaciones-toggle-icon', 'actuaciones');
        DomUtils.getById('actuaciones-header').addEventListener('click', () => Hero.update());
        Utils.toggleCollapsible('tools-header', 'tools-collapsible', 'tools-toggle-icon', 'tools');

        // Modal overlay click
        DomUtils.getById('editModalOverlay').addEventListener('click', (e) => {
            if (e.target.id === 'editModalOverlay') EditModal.close();
        });

        // Widget add button
    });
});
