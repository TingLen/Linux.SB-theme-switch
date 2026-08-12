// ==UserScript==
// @name         Linux.SB 扩展主题
// @namespace    https://linux.sb/
// @version      1.4.0
// @description  为 Linux.SB 增加多个可切换的完整主题
// @author       Codex
// @license      MIT
// @match        https://linux.sb/*
// @run-at       document-start
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// ==/UserScript==

(() => {
  'use strict';

  const STORAGE_KEY = 'linux-sb-selected-theme';
  const CUSTOM_THEME_STORAGE_KEY = 'linux-sb-custom-theme';
  const OFFICIAL_THEME_ID = 'official';
  const CUSTOM_THEME_ID = 'custom';
  const STYLE_ID = 'linux-sb-userscript-theme';

  const commonVariables = {
    '--transition-normal': '.2s ease',
    '--font-size-xs': '12px',
    '--font-size-sm': '13px',
    '--font-size-md': '14px',
    '--font-size-lg': '16px',
    '--font-size-xl': '18px',
    '--font-mono': 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace',
    '--radius': '6px',
    '--radius-sm': '4px',
  };

  const themes = {
    violet: {
      name: '暮光紫',
      tag: '油猴',
      swatches: ['#7c3aed', '#faf7ff', '#ffffff', '#2e1065'],
      variables: {
        '--bg': '#faf7ff',
        '--panel': '#ffffff',
        '--line': '#e9ddf5',
        '--line-soft': '#f5effa',
        '--text': '#2e1065',
        '--text-muted': '#6b5a7e',
        '--text-subtle': '#9b8aaa',
        '--text-disabled': '#c4b5d0',
        '--brand': '#7c3aed',
        '--brand-hover': '#6d28d9',
        '--brand-soft': '#f3e8ff',
        '--success': '#16a34a',
        '--success-soft': '#f0fdf4',
        '--danger': '#dc2626',
        '--danger-soft': '#fef2f2',
        '--warning': '#c2410c',
        '--warning-soft': '#fff7ed',
        '--info': '#2563eb',
        '--info-soft': '#eff6ff',
        '--inverse': '#2e1065',
        '--inverse-border': '#4c1d95',
        '--inverse-text': '#ffffff',
        '--color-dark-rgb': '46,16,101',
        '--backdrop': 'rgba(46,16,101,.42)',
        '--shadow-base': 'rgba(76,29,149,.06)',
        '--shadow-medium': 'rgba(76,29,149,.14)',
        '--focus-ring': 'rgba(124,58,237,.24)',
      },
    },
    ocean: {
      name: '深海蓝',
      tag: '油猴',
      swatches: ['#0284c7', '#f0f9ff', '#ffffff', '#0c4a6e'],
      variables: {
        '--bg': '#f0f9ff',
        '--panel': '#ffffff',
        '--line': '#d7eaf4',
        '--line-soft': '#edf7fb',
        '--text': '#0c4a6e',
        '--text-muted': '#426b80',
        '--text-subtle': '#7e9cab',
        '--text-disabled': '#aec2cc',
        '--brand': '#0284c7',
        '--brand-hover': '#0369a1',
        '--brand-soft': '#e0f2fe',
        '--success': '#059669',
        '--success-soft': '#ecfdf5',
        '--danger': '#dc2626',
        '--danger-soft': '#fef2f2',
        '--warning': '#d97706',
        '--warning-soft': '#fffbeb',
        '--info': '#2563eb',
        '--info-soft': '#eff6ff',
        '--inverse': '#082f49',
        '--inverse-border': '#0c4a6e',
        '--inverse-text': '#ffffff',
        '--color-dark-rgb': '8,47,73',
        '--backdrop': 'rgba(8,47,73,.42)',
        '--shadow-base': 'rgba(3,105,161,.06)',
        '--shadow-medium': 'rgba(3,105,161,.14)',
        '--focus-ring': 'rgba(2,132,199,.24)',
      },
    },
    sakura: {
      name: '樱花粉',
      tag: '油猴',
      swatches: ['#db2777', '#fff7fb', '#ffffff', '#831843'],
      variables: {
        '--bg': '#fff7fb',
        '--panel': '#ffffff',
        '--line': '#f4dce8',
        '--line-soft': '#fbf0f5',
        '--text': '#831843',
        '--text-muted': '#92506d',
        '--text-subtle': '#b68398',
        '--text-disabled': '#d3b3c1',
        '--brand': '#db2777',
        '--brand-hover': '#be185d',
        '--brand-soft': '#fce7f3',
        '--success': '#16a34a',
        '--success-soft': '#f0fdf4',
        '--danger': '#e11d48',
        '--danger-soft': '#fff1f2',
        '--warning': '#c2410c',
        '--warning-soft': '#fff7ed',
        '--info': '#2563eb',
        '--info-soft': '#eff6ff',
        '--inverse': '#500724',
        '--inverse-border': '#831843',
        '--inverse-text': '#ffffff',
        '--color-dark-rgb': '80,7,36',
        '--backdrop': 'rgba(80,7,36,.42)',
        '--shadow-base': 'rgba(190,24,93,.06)',
        '--shadow-medium': 'rgba(190,24,93,.14)',
        '--focus-ring': 'rgba(219,39,119,.22)',
      },
    },
    midnight: {
      name: '午夜青',
      tag: '油猴',
      swatches: ['#2dd4bf', '#111827', '#1f2937', '#f3f4f6'],
      variables: {
        '--bg': '#111827',
        '--panel': '#1f2937',
        '--line': '#374151',
        '--line-soft': '#2b3647',
        '--text': '#f3f4f6',
        '--text-muted': '#cbd5e1',
        '--text-subtle': '#94a3b8',
        '--text-disabled': '#64748b',
        '--brand': '#2dd4bf',
        '--brand-hover': '#5eead4',
        '--brand-soft': '#153c3b',
        '--success': '#4ade80',
        '--success-soft': '#143724',
        '--danger': '#fb7185',
        '--danger-soft': '#451a25',
        '--warning': '#fbbf24',
        '--warning-soft': '#422f12',
        '--info': '#60a5fa',
        '--info-soft': '#172e52',
        '--inverse': '#f8fafc',
        '--inverse-border': '#cbd5e1',
        '--inverse-text': '#0f172a',
        '--color-dark-rgb': '0,0,0',
        '--backdrop': 'rgba(0,0,0,.62)',
        '--shadow-base': 'rgba(0,0,0,.16)',
        '--shadow-medium': 'rgba(0,0,0,.32)',
        '--focus-ring': 'rgba(45,212,191,.24)',
      },
    },
    miku: {
      name: '初音未来',
      tag: '油猴 · 背景',
      swatches: ['#39c5bb', '#e9fffc', '#ffffff', '#243b4a'],
      variables: {
        '--bg': '#e9fffc',
        '--panel': '#ffffff',
        '--line': '#bfe8e3',
        '--line-soft': '#def5f2',
        '--text': '#243b4a',
        '--text-muted': '#52717c',
        '--text-subtle': '#7fa0a8',
        '--text-disabled': '#aac2c6',
        '--brand': '#39c5bb',
        '--brand-hover': '#20a99f',
        '--brand-soft': '#d9f8f4',
        '--success': '#39c5bb',
        '--success-soft': '#d9f8f4',
        '--danger': '#e84a7f',
        '--danger-soft': '#fff0f5',
        '--warning': '#e59b28',
        '--warning-soft': '#fff8e8',
        '--info': '#38a7d8',
        '--info-soft': '#e8f7fd',
        '--inverse': '#243b4a',
        '--inverse-border': '#365768',
        '--inverse-text': '#ffffff',
        '--color-dark-rgb': '36,59,74',
        '--backdrop': 'rgba(36,59,74,.46)',
        '--shadow-base': 'rgba(22,115,110,.08)',
        '--shadow-medium': 'rgba(22,115,110,.18)',
        '--focus-ring': 'rgba(57,197,187,.28)',
      },
      customCss: `
        html {
          background: var(--bg) !important;
        }

        body {
          background:
            linear-gradient(rgba(233, 255, 252, 0.3), rgba(233, 255, 252, 0.3)),
            url("https://beeimg.us.ci/temp/f796b907ad0bf5e1810e9c80bbe61f7d.jpg")
            center / cover fixed no-repeat !important;
        }

        .top,
        .forum-more-region {
          background: rgba(255, 255, 255, 0.58) !important;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .home-shell,
        .box,
        .card,
        .list,
        .user-header,
        .user-bio {
          background: rgba(255, 255, 255, 0.78) !important;
        }

        .main-panel,
        .sidebar-card,
        .reply-panel {
          background: rgba(255, 255, 255, 0.58) !important;
        }

        .main-panel > .topic-toolbar {
          margin-bottom: 0;
          padding: 12px 14px 10px;
        }

        .main-panel > .post-list {
          padding: 0 14px 12px;
        }

        .main-panel > .topic-form-panel {
          margin: 0;
          padding: 12px 14px;
        }

        .topic-post-list > .post-entry {
          border-radius: var(--radius-sm);
          transition: background-color var(--transition-normal);
        }

        .topic-post-list > .post-entry:hover {
          background: rgba(217, 248, 244, 0.52) !important;
        }

        @media (max-width: 720px) {
          .main-panel > .topic-toolbar {
            padding: 8px 10px 6px;
          }

          .main-panel > .post-list {
            padding: 0 10px 8px;
          }

          .main-panel > .topic-form-panel {
            padding: 8px 10px;
          }
        }
      `,
    },
    misaka: {
      name: '御坂美琴',
      tag: '油猴 · 背景',
      swatches: ['#a66f55', '#f4a62a', '#f8f4ef', '#2f4166'],
      variables: {
        '--bg': '#f5f1ec',
        '--panel': '#fffdfa',
        '--line': '#ddcfc5',
        '--line-soft': '#eee5de',
        '--text': '#3f332f',
        '--text-muted': '#735f56',
        '--text-subtle': '#9d887e',
        '--text-disabled': '#c2b2a9',
        '--brand': '#a66f55',
        '--brand-hover': '#87533d',
        '--brand-soft': '#f3e5dc',
        '--success': '#d98a18',
        '--success-soft': '#fff2d7',
        '--danger': '#d94b4b',
        '--danger-soft': '#fff0ed',
        '--warning': '#f4a62a',
        '--warning-soft': '#fff4dc',
        '--info': '#376fc3',
        '--info-soft': '#e8f0fc',
        '--inverse': '#2f4166',
        '--inverse-border': '#455c86',
        '--inverse-text': '#ffffff',
        '--color-dark-rgb': '47,65,102',
        '--backdrop': 'rgba(47,65,102,.48)',
        '--shadow-base': 'rgba(74,52,43,.08)',
        '--shadow-medium': 'rgba(47,65,102,.2)',
        '--focus-ring': 'rgba(244,166,42,.3)',
      },
      customCss: `
        html {
          background: var(--bg) !important;
        }

        body {
          background:
            linear-gradient(rgba(255, 248, 238, 0.24), rgba(239, 246, 255, 0.24)),
            url("https://beeimg.us.ci/temp/c743505337933920928510150dfb86ba.jpeg")
            center / cover fixed no-repeat !important;
        }

        .top,
        .forum-more-region {
          background: rgba(255, 253, 250, 0.58) !important;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .home-shell,
        .box,
        .card,
        .list,
        .user-header,
        .user-bio {
          background: rgba(255, 253, 250, 0.78) !important;
        }

        .main-panel,
        .sidebar-card,
        .reply-panel {
          background: rgba(255, 253, 250, 0.58) !important;
        }

        .main-panel > .topic-toolbar {
          margin-bottom: 0;
          padding: 12px 14px 10px;
        }

        .main-panel > .post-list {
          padding: 0 14px 12px;
        }

        .main-panel > .topic-form-panel {
          margin: 0;
          padding: 12px 14px;
        }

        .topic-post-list > .post-entry {
          border-radius: var(--radius-sm);
          transition: background-color var(--transition-normal);
        }

        .topic-post-list > .post-entry:hover {
          background: rgba(255, 226, 179, 0.48) !important;
        }

        @media (max-width: 720px) {
          .main-panel > .topic-toolbar {
            padding: 8px 10px 6px;
          }

          .main-panel > .post-list {
            padding: 0 10px 8px;
          }

          .main-panel > .topic-form-panel {
            padding: 8px 10px;
          }
        }
      `,
    },
  };

  const defaultCustomTheme = {
    name: '自定义主题',
    variables: {
      ...themes.violet.variables,
      ...commonVariables,
    },
    image: {
      url: '',
      overlayColor: '#faf7ff',
      overlayOpacity: '0.3',
      panelOpacity: '0.58',
      hoverOpacity: '0.52',
    },
  };

  const variableGroups = [
    {
      title: '基础色彩',
      names: [
        '--bg', '--panel', '--line', '--line-soft', '--text', '--text-muted',
        '--text-subtle', '--text-disabled', '--brand', '--brand-hover', '--brand-soft',
      ],
    },
    {
      title: '状态色彩',
      names: [
        '--success', '--success-soft', '--danger', '--danger-soft', '--warning',
        '--warning-soft', '--info', '--info-soft', '--inverse', '--inverse-border',
        '--inverse-text', '--color-dark-rgb', '--backdrop', '--shadow-base',
        '--shadow-medium', '--focus-ring',
      ],
    },
    {
      title: '尺寸与字体',
      names: Object.keys(commonVariables),
    },
  ];

  function getSelectedThemeId() {
    const selectedThemeId = GM_getValue(STORAGE_KEY, OFFICIAL_THEME_ID);
    return themes[selectedThemeId] || selectedThemeId === CUSTOM_THEME_ID
      ? selectedThemeId
      : OFFICIAL_THEME_ID;
  }

  function getCustomThemeConfig() {
    const savedConfig = GM_getValue(CUSTOM_THEME_STORAGE_KEY, null);

    return {
      name: savedConfig?.name || defaultCustomTheme.name,
      variables: {
        ...defaultCustomTheme.variables,
        ...(savedConfig?.variables ?? {}),
      },
      image: {
        ...defaultCustomTheme.image,
        ...(savedConfig?.image ?? {}),
      },
    };
  }

  function hexToRgb(hexColor) {
    const normalized = hexColor.trim().replace(/^#/, '');

    if (!/^[\da-f]{6}$/i.test(normalized)) {
      return null;
    }

    return [0, 2, 4].map((offset) => Number.parseInt(normalized.slice(offset, offset + 2), 16));
  }

  function createCustomImageCss(config) {
    const imageUrl = config.image.url.trim();

    if (!imageUrl) {
      return '';
    }

    const overlayRgb = hexToRgb(config.image.overlayColor) ?? [255, 255, 255];
    const overlayOpacity = Number(config.image.overlayOpacity);
    const panelOpacity = Number(config.image.panelOpacity);
    const hoverOpacity = Number(config.image.hoverOpacity);

    return `
      html {
        background: var(--bg) !important;
      }

      body {
        background:
          linear-gradient(
            rgba(${overlayRgb.join(',')}, ${overlayOpacity}),
            rgba(${overlayRgb.join(',')}, ${overlayOpacity})
          ),
          url("${imageUrl.replaceAll('"', '\\"')}") center / cover fixed no-repeat !important;
      }

      .top,
      .forum-more-region {
        background: rgba(${overlayRgb.join(',')}, ${panelOpacity}) !important;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
      }

      .home-shell,
      .box,
      .card,
      .list,
      .user-header,
      .user-bio {
        background: rgba(${overlayRgb.join(',')}, ${Math.min(panelOpacity + 0.2, 1)}) !important;
      }

      .main-panel,
      .sidebar-card,
      .reply-panel {
        background: rgba(${overlayRgb.join(',')}, ${panelOpacity}) !important;
      }

      .main-panel > .topic-toolbar {
        margin-bottom: 0;
        padding: 12px 14px 10px;
      }

      .main-panel > .post-list {
        padding: 0 14px 12px;
      }

      .main-panel > .topic-form-panel {
        margin: 0;
        padding: 12px 14px;
      }

      .topic-post-list > .post-entry {
        border-radius: var(--radius-sm);
        transition: background-color var(--transition-normal);
      }

      .topic-post-list > .post-entry:hover {
        background: rgba(${overlayRgb.join(',')}, ${hoverOpacity}) !important;
      }

      @media (max-width: 720px) {
        .main-panel > .topic-toolbar {
          padding: 8px 10px 6px;
        }

        .main-panel > .post-list {
          padding: 0 10px 8px;
        }

        .main-panel > .topic-form-panel {
          padding: 8px 10px;
        }
      }
    `;
  }

  function getTheme(themeId) {
    if (themeId !== CUSTOM_THEME_ID) {
      return themes[themeId];
    }

    const config = getCustomThemeConfig();
    return {
      name: config.name,
      tag: config.image.url.trim() ? '自定义 · 背景' : '自定义',
      swatches: [
        config.variables['--brand'],
        config.variables['--bg'],
        config.variables['--panel'],
        config.variables['--text'],
      ],
      variables: config.variables,
      customCss: createCustomImageCss(config),
    };
  }

  function createThemeCss(theme) {
    const variables = {
      ...theme.variables,
      ...commonVariables,
    };

    const declarations = Object.entries(variables)
      .map(([name, value]) => `${name}: ${value} !important;`)
      .join('\n');

    return `:root {\n${declarations}\n}\n${theme.customCss ?? ''}`;
  }

  function removeThemeStyle() {
    document.getElementById(STYLE_ID)?.remove();
  }

  function applyTheme(themeId) {
    removeThemeStyle();

    if (themeId === OFFICIAL_THEME_ID) {
      return;
    }

    const theme = getTheme(themeId);

    if (!theme) {
      return;
    }

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = createThemeCss(theme);
    (document.head ?? document.documentElement).append(style);
  }

  function createSwatches(colors) {
    const container = document.createElement('div');
    container.className = 'theme-swatches';

    for (const color of colors) {
      const swatch = document.createElement('span');
      swatch.className = 'theme-swatch';
      swatch.style.background = color;
      container.append(swatch);
    }

    return container;
  }

  function createThemeCard(themeId, theme, selectedThemeId) {
    const card = document.createElement('div');
    card.className = `theme-switch-card${themeId === selectedThemeId ? ' active' : ''}`;
    card.dataset.userscriptThemeId = themeId;

    const firstRow = document.createElement('div');
    firstRow.className = 'theme-switch-row1';

    const name = document.createElement('span');
    name.className = 'theme-switch-name';
    name.textContent = theme.name;

    const tag = document.createElement('span');
    tag.className = 'theme-switch-tag';
    tag.textContent = theme.tag;

    firstRow.append(name, tag);

    const secondRow = document.createElement('div');
    secondRow.className = 'theme-switch-row2';
    secondRow.append(createSwatches(theme.swatches));

    const action = document.createElement(themeId === selectedThemeId ? 'span' : 'button');
    action.className = themeId === selectedThemeId ? 'theme-switch-active' : 'theme-switch-btn';
    action.textContent = themeId === selectedThemeId ? '使用中' : '切换';

    if (action instanceof HTMLButtonElement) {
      action.type = 'button';
      action.addEventListener('click', () => selectTheme(themeId));
    }

    secondRow.append(action);

    if (themeId === CUSTOM_THEME_ID) {
      const editButton = document.createElement('button');
      editButton.type = 'button';
      editButton.className = 'theme-switch-btn';
      editButton.textContent = '编辑';
      editButton.addEventListener('click', toggleCustomThemeEditor);
      secondRow.append(editButton);
    }

    card.append(firstRow, secondRow);
    return card;
  }

  function createField(labelText, input) {
    const label = document.createElement('label');
    label.className = 'userscript-theme-field';

    const labelName = document.createElement('span');
    labelName.textContent = labelText;

    label.append(labelName, input);
    return label;
  }

  function createTextInput(name, value, type = 'text') {
    const input = document.createElement('input');
    input.type = type;
    input.name = name;
    input.value = value;
    input.autocomplete = 'off';
    return input;
  }

  function isHexColor(value) {
    return /^#[\da-f]{6}$/i.test(value.trim());
  }

  function createVariableInput(variableName, value) {
    const textInput = createTextInput(`variable:${variableName}`, value);

    if (!isHexColor(value)) {
      return textInput;
    }

    const container = document.createElement('div');
    container.className = 'userscript-theme-color-input';

    const colorInput = document.createElement('input');
    colorInput.type = 'color';
    colorInput.value = value;
    colorInput.setAttribute('aria-label', `${variableName} 颜色选择器`);

    colorInput.addEventListener('input', () => {
      textInput.value = colorInput.value;
    });

    textInput.addEventListener('input', () => {
      if (isHexColor(textInput.value)) {
        colorInput.value = textInput.value;
      }
    });

    container.append(colorInput, textInput);
    return container;
  }

  function createCustomThemeEditor() {
    const config = getCustomThemeConfig();
    const editor = document.createElement('form');
    editor.dataset.customThemeEditor = '';
    editor.className = 'userscript-theme-editor';
    editor.hidden = true;

    const heading = document.createElement('h3');
    heading.textContent = '编辑自定义主题';

    const description = document.createElement('p');
    description.className = 'muted';
    description.textContent = '图片 URL 为空时使用普通主题；填写 URL 后自动启用背景图片模式。';

    const basicGroup = document.createElement('fieldset');
    const basicLegend = document.createElement('legend');
    basicLegend.textContent = '基本设置';
    basicGroup.append(
      basicLegend,
      createField('主题名称', createTextInput('themeName', config.name)),
    );

    for (const group of variableGroups) {
      const fieldset = document.createElement('fieldset');
      const legend = document.createElement('legend');
      legend.textContent = group.title;
      fieldset.append(legend);

      const fields = document.createElement('div');
      fields.className = 'userscript-theme-fields';

      for (const variableName of group.names) {
        const input = createVariableInput(variableName, config.variables[variableName]);
        fields.append(createField(variableName, input));
      }

      fieldset.append(fields);
      editor.append(fieldset);
    }

    const imageGroup = document.createElement('fieldset');
    const imageLegend = document.createElement('legend');
    imageLegend.textContent = '背景图片设置';

    const imageFields = document.createElement('div');
    imageFields.className = 'userscript-theme-fields';

    const imageUrlInput = createTextInput('imageUrl', config.image.url, 'url');
    imageUrlInput.placeholder = 'https://example.com/background.jpg';

    const overlayColorInput = createTextInput('overlayColor', config.image.overlayColor, 'color');
    const overlayOpacityInput = createTextInput('overlayOpacity', config.image.overlayOpacity, 'number');
    const panelOpacityInput = createTextInput('panelOpacity', config.image.panelOpacity, 'number');
    const hoverOpacityInput = createTextInput('hoverOpacity', config.image.hoverOpacity, 'number');

    for (const input of [overlayOpacityInput, panelOpacityInput, hoverOpacityInput]) {
      input.min = '0';
      input.max = '1';
      input.step = '0.01';
    }

    imageFields.append(
      createField('背景图片 URL（可留空）', imageUrlInput),
      createField('遮罩颜色', overlayColorInput),
      createField('遮罩透明度', overlayOpacityInput),
      createField('主要面板透明度', panelOpacityInput),
      createField('楼层 Hover 透明度', hoverOpacityInput),
    );
    imageGroup.append(imageLegend, imageFields);

    const actions = document.createElement('div');
    actions.className = 'userscript-theme-editor-actions';

    const saveButton = document.createElement('button');
    saveButton.type = 'submit';
    saveButton.textContent = '保存并使用';

    const resetButton = document.createElement('button');
    resetButton.type = 'button';
    resetButton.className = 'btn alt';
    resetButton.textContent = '恢复默认配置';
    resetButton.addEventListener('click', () => {
      GM_deleteValue(CUSTOM_THEME_STORAGE_KEY);

      if (getSelectedThemeId() === CUSTOM_THEME_ID) {
        applyTheme(CUSTOM_THEME_ID);
      }

      renderThemeCards(true);
    });

    actions.append(saveButton, resetButton);
    editor.prepend(heading, description, basicGroup);
    editor.append(imageGroup, actions);
    editor.addEventListener('submit', saveCustomTheme);
    return editor;
  }

  function toggleCustomThemeEditor() {
    const editor = document.querySelector('[data-custom-theme-editor]');

    if (editor instanceof HTMLElement) {
      editor.hidden = !editor.hidden;
    }
  }

  function readOpacity(form, name) {
    const value = Number(form.elements.namedItem(name)?.value);

    if (!Number.isFinite(value) || value < 0 || value > 1) {
      throw new Error(`${name} 必须是 0 到 1 之间的数字`);
    }

    return String(value);
  }

  function saveCustomTheme(event) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!(form instanceof HTMLFormElement)) {
      return;
    }

    try {
      const variables = {};

      for (const group of variableGroups) {
        for (const variableName of group.names) {
          const value = form.elements.namedItem(`variable:${variableName}`)?.value.trim();

          if (!value) {
            throw new Error(`${variableName} 不能为空`);
          }

          variables[variableName] = value;
        }
      }

      const imageUrl = form.elements.namedItem('imageUrl')?.value.trim() ?? '';

      if (imageUrl && !/^https?:\/\//i.test(imageUrl)) {
        throw new Error('背景图片 URL 必须以 http:// 或 https:// 开头');
      }

      const config = {
        name: form.elements.namedItem('themeName')?.value.trim() || defaultCustomTheme.name,
        variables,
        image: {
          url: imageUrl,
          overlayColor: form.elements.namedItem('overlayColor')?.value || '#ffffff',
          overlayOpacity: readOpacity(form, 'overlayOpacity'),
          panelOpacity: readOpacity(form, 'panelOpacity'),
          hoverOpacity: readOpacity(form, 'hoverOpacity'),
        },
      };

      GM_setValue(CUSTOM_THEME_STORAGE_KEY, config);
      selectTheme(CUSTOM_THEME_ID, true);
    } catch (error) {
      window.alert(error instanceof Error ? error.message : '自定义主题保存失败');
    }
  }

  function renderThemeCards(openEditor = false) {
    if (location.pathname !== '/theme_switch') {
      return;
    }

    const officialGrid = document.querySelector('.theme-switch-grid');

    if (!officialGrid) {
      return;
    }

    document.querySelector('[data-userscript-theme-section]')?.remove();

    const section = document.createElement('div');
    section.dataset.userscriptThemeSection = '';
    section.style.marginTop = '18px';

    const title = document.createElement('h3');
    title.textContent = '油猴扩展主题';
    title.style.margin = '0 0 10px';
    title.style.fontSize = '15px';

    const description = document.createElement('p');
    description.className = 'muted';
    description.textContent = '只在当前浏览器生效，不修改网站账号保存的官方主题。';
    description.style.margin = '0 0 12px';

    const grid = document.createElement('div');
    grid.className = 'theme-switch-grid';

    const selectedThemeId = getSelectedThemeId();
    const officialTheme = {
      name: '跟随官方',
      tag: '关闭覆盖',
      swatches: ['#2ecc71', '#f5f5f5', '#ffffff', '#222222'],
    };

    grid.append(createThemeCard(OFFICIAL_THEME_ID, officialTheme, selectedThemeId));

    for (const [themeId, theme] of Object.entries(themes)) {
      grid.append(createThemeCard(themeId, theme, selectedThemeId));
    }

    grid.append(createThemeCard(CUSTOM_THEME_ID, getTheme(CUSTOM_THEME_ID), selectedThemeId));

    const editorStyle = document.createElement('style');
    editorStyle.textContent = `
      .userscript-theme-editor {
        margin-top: 14px;
        padding: 14px;
        border: 1px solid var(--line);
        border-radius: var(--radius);
        background: var(--panel);
      }

      .userscript-theme-editor[hidden] {
        display: none;
      }

      .userscript-theme-editor h3 {
        margin: 0 0 6px;
      }

      .userscript-theme-editor fieldset {
        margin: 14px 0 0;
        padding: 12px;
        border: 1px solid var(--line);
        border-radius: var(--radius-sm);
      }

      .userscript-theme-editor legend {
        padding: 0 6px;
        color: var(--text-muted);
        font-weight: 600;
      }

      .userscript-theme-fields {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
      }

      .userscript-theme-field {
        display: grid;
        gap: 5px;
        min-width: 0;
        color: var(--text-muted);
        font-size: var(--font-size-xs);
      }

      .userscript-theme-field input {
        min-width: 0;
      }

      .userscript-theme-color-input {
        display: grid;
        grid-template-columns: 42px minmax(0, 1fr);
        gap: 6px;
        min-width: 0;
      }

      .userscript-theme-color-input input[type="color"] {
        width: 42px;
        height: 34px;
        padding: 2px;
        cursor: pointer;
      }

      .userscript-theme-editor-actions {
        display: flex;
        gap: 8px;
        margin-top: 14px;
      }

      @media (max-width: 720px) {
        .userscript-theme-fields {
          grid-template-columns: 1fr;
        }
      }
    `;

    const editor = createCustomThemeEditor();
    editor.hidden = !openEditor;
    section.append(title, description, grid, editorStyle, editor);
    officialGrid.parentElement?.append(section);
  }

  function selectTheme(themeId, openEditor = false) {
    if (themeId === OFFICIAL_THEME_ID) {
      GM_deleteValue(STORAGE_KEY);
    } else {
      GM_setValue(STORAGE_KEY, themeId);
    }

    applyTheme(themeId);
    renderThemeCards(openEditor);
  }

  function bindOfficialThemeReset() {
    if (location.pathname !== '/theme_switch') {
      return;
    }

    document.addEventListener(
      'submit',
      (event) => {
        const form = event.target;

        if (!(form instanceof HTMLFormElement)) {
          return;
        }

        if (!form.matches('form[action="/theme_switch"]')) {
          return;
        }

        GM_deleteValue(STORAGE_KEY);
        removeThemeStyle();
      },
      true,
    );
  }

  applyTheme(getSelectedThemeId());
  bindOfficialThemeReset();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderThemeCards, { once: true });
  } else {
    renderThemeCards();
  }
})();
