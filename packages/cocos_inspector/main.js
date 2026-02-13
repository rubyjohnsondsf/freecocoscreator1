'use strict';
const _0x9307 = [
    '79020KEiWXX',
    'ready-to-s',
    ':updateCon',
    'Toggle\x20Min',
    'disableWeb',
    'iZkrR',
    '112697WGTuhB',
    'previewPor',
    '7hBrjUk',
    'ent\x20size',
    '../cocos-i',
    'PreviewSer',
    'sendToAll',
    'mtsul',
    'requestHea',
    'dow',
    'aderUrls',
    'simpleMode',
    'how',
    './tj',
    'index_low_',
    'webContent',
    'IWkAE',
    'config.jso',
    'file://',
    'Menu',
    'User',
    'QBfYX',
    'defaultSes',
    'skrwj',
    'Windows',
    'vkFjM',
    'split',
    'nrpxQ',
    'menu',
    'Selection',
    'nfigDataFo',
    'Mode()',
    'CwKCh',
    'Ipc',
    'WsOMe',
    'has\x20tray\x20a',
    'show',
    'qYsZB',
    'zjCcM',
    'getContent',
    'OFzQq',
    'error',
    'dzBSx',
    'ector',
    'createFrom',
    'oqpEM',
    'click',
    'nspector-c',
    'de(',
    'index.html',
    'rMain',
    'tryShowWin',
    'glass',
    ':focusNode',
    'qzdkt',
    'url',
    'join',
    'setting.to',
    'includes',
    'setHeader',
    'version',
    'electron',
    'nativeWin',
    'returnValu',
    'process',
    'parse',
    'onBeforeSe',
    'v.switchMo',
    'focusAsset',
    'json',
    'utf-8',
    'exports',
    'setReqHead',
    'loadURL',
    '302275xZMCCx',
    'showWindow',
    'fixed\x20cont',
    'getUserDat',
    'assign',
    'Okrng',
    '198136kRbQSM',
    'node',
    '4|0|5|2|1|',
    'OpenDevToo',
    'executeJav',
    '1SHOaMq',
    'rrSKI',
    'setting.co',
    '0|4|3|5|1|',
    'xZXsu',
    './icon.png',
    'isteners',
    'DXImQ',
    'xshTq',
    'jWqqV',
    'size',
    'active',
    'fhnTk',
    'assets:hin',
    '&mode=',
    'ggleSimple',
    'udLQj',
    '#2e2c29',
    'Size',
    'i\x20Mode',
    '?port=',
    'insertCSS',
    'removeAllL',
    'OpMus',
    'setContext',
    'ndHeaders',
    'warn',
    'bind',
    'lready!',
    'isPortrait',
    './package.',
    'if(window[',
    'openDevToo',
    'append',
    'versions',
    'updateConf',
    'readFileSy',
    'path',
    'UDDAI',
    'asset',
    'getUserTok',
    'sion',
    'refresh()',
    'electron.h',
    'fig',
    'destroy',
    'ver',
    ':focusAsse',
    'setImage',
    'registerHe',
    '10138MFUUoR',
    'name',
    '22669HbLnTw',
    'setMenu',
    'aScript',
    'yDucP',
    'hFlzX',
    '\x27v\x27]||v)v.',
    'setMenuBar',
    'setContent',
    'then',
    'mainPreloa',
    'closed',
    'ector\x20v',
    'Cocos\x20Insp',
    'Path',
    'ders',
    'rdUvj',
    'KvWcH',
    '27cfjIjn',
    'type',
    'Window',
    'existsSync',
    'webRequest',
    'focusNode',
    'tml',
    '142brVubr',
    'PyAsS',
    'Visibility',
    'GdcKW',
    'Sec',
    'select',
    'lvjUW',
    'd.js',
    'resize',
    'onfig.json',
    '1dSgYUN'
];
function _0x5df4(_0x2433dd, _0x39b204) {
    _0x2433dd = _0x2433dd - (0xdbf + 0xec * -0x2 + -0x85 * 0x16);
    let _0x22a644 = _0x9307[_0x2433dd];
    return _0x22a644;
}
const _0x3efd8f = _0x5df4;
(function (_0x334d75, _0x4452a4) {
    const _0x1827a5 = _0x5df4;
    while (!![]) {
        try {
            const _0x4fa693 = -parseInt(_0x1827a5(0xdc)) + parseInt(_0x1827a5(0x80)) + parseInt(_0x1827a5(0xb7)) * -parseInt(_0x1827a5(0x85)) + -parseInt(_0x1827a5(0xb9)) * parseInt(_0x1827a5(0xe4)) + parseInt(_0x1827a5(0xca)) * -parseInt(_0x1827a5(0xd1)) + parseInt(_0x1827a5(0xe2)) * -parseInt(_0x1827a5(0xdb)) + parseInt(_0x1827a5(0x7a));
            if (_0x4fa693 === _0x4452a4)
                break;
            else
                _0x334d75['push'](_0x334d75['shift']());
        } catch (_0x4dc5cb) {
            _0x334d75['push'](_0x334d75['shift']());
        }
    }
}(_0x9307, 0x1 * -0x3f1 + -0x52f * -0x49 + 0x9cf1));
const {Tray, BrowserWindow, nativeImage, app, remote, ipcMain, session, Menu, MenuItem} = require(_0x3efd8f(0x11f)), path = require(_0x3efd8f(0xaa)), pcs = require(_0x3efd8f(0x122)), os = require('os'), folder = '', devTools = ![];
let win, tray = null, mode = 0x1ba0 + -0x290 * -0x3 + -0x2350, unloaded = ![];
const PKG_NAME = require(_0x3efd8f(0xa3) + _0x3efd8f(0x127))[_0x3efd8f(0xb8)], PKG_VERSION = require(_0x3efd8f(0xa3) + _0x3efd8f(0x127))[_0x3efd8f(0x11e)];
let {ebtMain} = require(_0x3efd8f(0xef)), fs = require('fs'), _configPath = path[_0x3efd8f(0x11a)](__dirname, _0x3efd8f(0xf3) + 'n'), __parentConfig = path[_0x3efd8f(0x11a)](__dirname, _0x3efd8f(0xe6) + _0x3efd8f(0x111) + _0x3efd8f(0xda));
function readConfig() {
    const _0x59e492 = _0x3efd8f, _0x2eb0d4 = { 'KvWcH': _0x59e492(0x128) };
    let _0x2c6c06 = '';
    return fs[_0x59e492(0xcd)](__parentConfig) ? _0x2c6c06 = fs[_0x59e492(0xa9) + 'nc'](__parentConfig, { 'encoding': _0x2eb0d4[_0x59e492(0xc9)] }) : _0x2c6c06 = fs[_0x59e492(0xa9) + 'nc'](_configPath, { 'encoding': _0x2eb0d4[_0x59e492(0xc9)] }), JSON[_0x59e492(0x123)](_0x2c6c06);
}
let config = readConfig(), disableWebSec = Boolean(config[_0x3efd8f(0xe0) + _0x3efd8f(0xd5)]), dw = -0x571 + 0x1722 + -0x11b1, dh = -0xb9 * 0x7 + 0x1 * 0x21f + 0x5e * 0x8;
function changeDWH() {
    const _0xd97956 = _0x3efd8f, _0x12492e = {
            'rrSKI': _0xd97956(0xfa),
            'iZkrR': function (_0x3411fa, _0x15bd00) {
                return _0x3411fa + _0x15bd00;
            }
        };
    dw = config[_0xd97956(0xed)] ? config[_0xd97956(0xa2)] ? config[_0xd97956(0x8f)][-0x1 * -0x1625 + 0x15d6 + 0x4e3 * -0x9] : config[_0xd97956(0x8f)][0x153b + -0xa * -0x281 + -0x2e44] : -0x16cc + 0x13be * -0x1 + 0x2df8 * 0x1;
    if (os[_0xd97956(0xcb)]()[_0xd97956(0x11c)](_0x12492e[_0xd97956(0x86)])) {
    }
    dh = config[_0xd97956(0xed)] ? _0x12492e[_0xd97956(0xe1)](config[_0xd97956(0xa2)] ? config[_0xd97956(0x8f)][-0xcfe * -0x2 + -0xae8 + -0x11 * 0xe3] : config[_0xd97956(0x8f)][-0x1558 + -0x1 * -0x10c + 0x144c], 0x247f + -0x48c + 0x40 * -0x7f) : -0x7 * 0x247 + 0x1e8 * 0x6 + 0x6d9 * 0x1;
}
changeDWH();
let u = null;
const customHeaders = {};
module[_0x3efd8f(0x129)] = {
    async 'load'() {
        const _0x2b1e1f = _0x3efd8f, _0x4d838d = { 'vkFjM': _0x2b1e1f(0x88) + '2' }, _0xc226ba = _0x4d838d[_0x2b1e1f(0xfb)][_0x2b1e1f(0xfc)]('|');
        let _0x5102fd = -0xc * -0x18b + 0x55c * 0x7 + -0x3808;
        while (!![]) {
            switch (_0xc226ba[_0x5102fd++]) {
            case '0':
                ipcMain['on'](PKG_NAME + _0x2b1e1f(0x117), this[_0x2b1e1f(0xcf)][_0x2b1e1f(0xa0)](this));
                continue;
            case '1':
                ipcMain['on'](_0x2b1e1f(0x12a) + 'er', this[_0x2b1e1f(0x11d)][_0x2b1e1f(0xa0)](this));
                continue;
            case '2':
                try {
                    u = await Editor[_0x2b1e1f(0xf6)][_0x2b1e1f(0x7d) + 'a'](), Object[_0x2b1e1f(0x7e)](u, await Editor[_0x2b1e1f(0xf6)][_0x2b1e1f(0xad) + 'en']());
                } catch (_0x27591c) {
                }
                continue;
            case '3':
                ipcMain['on'](PKG_NAME + (_0x2b1e1f(0xde) + _0x2b1e1f(0xb1)), this[_0x2b1e1f(0xa8) + 'ig'][_0x2b1e1f(0xa0)](this));
                continue;
            case '4':
                ipcMain['on'](PKG_NAME + (_0x2b1e1f(0xb4) + 't'), this[_0x2b1e1f(0x126)][_0x2b1e1f(0xa0)](this));
                continue;
            case '5':
                ipcMain['on'](_0x2b1e1f(0xb6) + _0x2b1e1f(0xec), this[_0x2b1e1f(0xb6) + _0x2b1e1f(0xec)][_0x2b1e1f(0xa0)](this));
                continue;
            }
            break;
        }
    },
    'unload'() {
        const _0x53e37b = _0x3efd8f, _0x22035c = { 'yDucP': _0x53e37b(0x82) + '3' }, _0x52c2ae = _0x22035c[_0x53e37b(0xbc)][_0x53e37b(0xfc)]('|');
        let _0x249b2f = 0x1 * 0xacf + 0x17e + -0xc4d;
        while (!![]) {
            switch (_0x52c2ae[_0x249b2f++]) {
            case '0':
                ipcMain[_0x53e37b(0x9b) + _0x53e37b(0x8b)](PKG_NAME + _0x53e37b(0x117));
                continue;
            case '1':
                ipcMain[_0x53e37b(0x9b) + _0x53e37b(0x8b)](_0x53e37b(0xb6) + _0x53e37b(0xec));
                continue;
            case '2':
                ipcMain[_0x53e37b(0x9b) + _0x53e37b(0x8b)](PKG_NAME + (_0x53e37b(0xde) + _0x53e37b(0xb1)));
                continue;
            case '3':
                ipcMain[_0x53e37b(0x9b) + _0x53e37b(0x8b)](_0x53e37b(0x12a) + 'er');
                continue;
            case '4':
                unloaded = !![];
                continue;
            case '5':
                ipcMain[_0x53e37b(0x9b) + _0x53e37b(0x8b)](PKG_NAME + (_0x53e37b(0xb4) + 't'));
                continue;
            }
            break;
        }
    },
    'focusNode'(_0x259dc8, _0x41648a) {
        const _0x23d382 = _0x3efd8f, _0x92c0ac = { 'rdUvj': _0x23d382(0x81) };
        Editor[_0x23d382(0xff)][_0x23d382(0xd6)](_0x92c0ac[_0x23d382(0xc8)], _0x41648a);
    },
    'focusAsset'(_0x195b5f, _0x566769) {
        const _0x42a4c2 = _0x3efd8f, _0x32fdcd = {
                'mtsul': _0x42a4c2(0x92) + 't',
                'qzdkt': _0x42a4c2(0xac)
            };
        Editor[_0x42a4c2(0x103)][_0x42a4c2(0xe8)](_0x32fdcd[_0x42a4c2(0xe9)], _0x566769), Editor[_0x42a4c2(0xff)][_0x42a4c2(0xd6)](_0x32fdcd[_0x42a4c2(0x118)], _0x566769);
    },
    'updateConfig'(_0x274bc5, _0x5ae4fe) {
        config = _0x5ae4fe;
    },
    'registerHeaderUrls'(_0x24133d, _0x3eba73) {
        const _0x4f0f00 = _0x3efd8f, _0x5dda29 = {
                'zjCcM': function (_0x1ba8ee, _0x100011) {
                    return _0x1ba8ee(_0x100011);
                }
            }, _0x59d746 = { 'urls': _0x3eba73 };
        session[_0x4f0f00(0xf8) + _0x4f0f00(0xae)][_0x4f0f00(0xce)][_0x4f0f00(0x124) + _0x4f0f00(0x9e)](_0x59d746, (_0x389783, _0xa9b7f3) => {
            const _0x2f25a4 = _0x4f0f00;
            try {
                let _0x358438 = customHeaders[_0x389783[_0x2f25a4(0x119)]];
                for (let _0xcab77b in _0x358438) {
                    _0x389783[_0x2f25a4(0xea) + _0x2f25a4(0xc7)][_0xcab77b] = _0x358438[_0xcab77b];
                }
                _0x5dda29[_0x2f25a4(0x108)](_0xa9b7f3, { 'requestHeaders': _0x389783[_0x2f25a4(0xea) + _0x2f25a4(0xc7)] });
            } catch (_0x3239af) {
                Editor[_0x2f25a4(0x10b)](_0x3239af), _0x3239af[_0x2f25a4(0x121) + 'e'] = ![];
            }
        }), _0x24133d[_0x4f0f00(0x121) + 'e'] = !![];
    },
    'setHeader'(_0x5b1727, _0x3e2c11, _0x29b1bf) {
        const _0x587c5b = _0x3efd8f;
        customHeaders[_0x3e2c11] = _0x29b1bf, _0x5b1727[_0x587c5b(0x121) + 'e'] = !![];
    },
    'showWindow'() {
        const _0x207fa1 = _0x3efd8f, _0x4849ab = {
                'DXImQ': function (_0x477868) {
                    return _0x477868();
                },
                'skrwj': function (_0xa46b3, _0x2aa742) {
                    return _0xa46b3 != _0x2aa742;
                },
                'dzBSx': _0x207fa1(0x7c) + _0x207fa1(0xe5),
                'qYsZB': _0x207fa1(0x87) + _0x207fa1(0x100) + _0x207fa1(0x114),
                'OpMus': function (_0x49aed7, _0x57a683) {
                    return _0x49aed7 + _0x57a683;
                },
                'QBfYX': _0x207fa1(0xc5) + _0x207fa1(0xc4),
                'udLQj': _0x207fa1(0x96),
                'OFzQq': _0x207fa1(0xfe),
                'PyAsS': _0x207fa1(0x90),
                'CwKCh': _0x207fa1(0xc5) + _0x207fa1(0x10d),
                'xshTq': _0x207fa1(0xd9),
                'GdcKW': _0x207fa1(0xdd) + _0x207fa1(0xee),
                'fhnTk': _0x207fa1(0xc3),
                'IWkAE': function (_0x1d5f9c, _0x404b0c) {
                    return _0x1d5f9c >= _0x404b0c;
                },
                'Okrng': function (_0xa3812a, _0x5b5b91) {
                    return _0xa3812a + _0x5b5b91;
                },
                'WsOMe': _0x207fa1(0x99),
                'nrpxQ': _0x207fa1(0x93)
            };
        if (win) {
            win[_0x207fa1(0x106)](), win[_0x207fa1(0xf1) + 's'][_0x207fa1(0x84) + _0x207fa1(0xbb)](_0x207fa1(0x125) + _0x207fa1(0x112) + mode + ')');
            return;
        }
        let _0x340395 = {
                'useContentSize': !![],
                'enablePreferredSizeMode': ![],
                'preferredSizeMode': ![],
                'webviewTag': !![],
                'nodeIntegration': !![],
                'enableRemoteModule': !![],
                'sandbox': ![],
                'devTools': devTools,
                'contextIsolation': ![],
                'webSecurity': !disableWebSec,
                'resizable': !config[_0x207fa1(0xed)],
                'minimizable': !config[_0x207fa1(0xed)],
                'maximizable': !config[_0x207fa1(0xed)],
                'preload': path[_0x207fa1(0x11a)](__dirname, folder + (_0x207fa1(0xc2) + _0x207fa1(0xd8)))
            }, _0x56dbf8 = {
                'width': dw,
                'height': dh,
                'title': _0x4849ab[_0x207fa1(0x9c)](_0x4849ab[_0x207fa1(0xf7)], PKG_VERSION),
                'backgroundColor': config[_0x207fa1(0x116)] ? null : _0x4849ab[_0x207fa1(0x95)],
                'webPreferences': _0x340395
            };
        Object[_0x207fa1(0x7e)](_0x56dbf8, {
            'vibrancy': _0x4849ab[_0x207fa1(0x10a)],
            'visualEffectState': _0x4849ab[_0x207fa1(0xd2)]
        });
        let _0x4a3c75 = new Editor[(_0x207fa1(0xcc))](_0x4849ab[_0x207fa1(0x102)], _0x56dbf8);
        win = _0x4a3c75[_0x207fa1(0x120)];
        win[_0x207fa1(0xf1) + 's'] && (win[_0x207fa1(0xf1) + 's'][_0x207fa1(0x9a)] = function (..._0x4c2bf7) {
        });
        try {
            win[_0x207fa1(0xba)](null), win[_0x207fa1(0xbf) + _0x207fa1(0xd3)](![]), win[_0x207fa1(0xbf) + _0x207fa1(0xd3)] = win[_0x207fa1(0xba)] = function (_0x2a53d8) {
            };
        } catch (_0x5dae88) {
        }
        win['on'](_0x4849ab[_0x207fa1(0x8d)], () => {
            const _0x2896df = _0x207fa1;
            try {
                win[_0x2896df(0xf1) + 's'][_0x2896df(0x84) + _0x2896df(0xbb)](_0x4849ab[_0x2896df(0x107)])[_0x2896df(0xc1)](function (_0x486776) {
                    const _0x2ca8ab = _0x2896df;
                    if (_0x486776)
                        config = _0x486776;
                    _0x4849ab[_0x2ca8ab(0x8c)](changeDWH);
                    if (config[_0x2ca8ab(0xed)] && win[_0x2ca8ab(0xf1) + 's']) {
                        let _0x5e7b45 = win[_0x2ca8ab(0x109) + _0x2ca8ab(0x97)]();
                        (_0x4849ab[_0x2ca8ab(0xf9)](dw, _0x5e7b45[-0x7a4 + 0x1331 + -0xb8d]), _0x4849ab[_0x2ca8ab(0xf9)](dh, _0x5e7b45[0xa * 0x329 + 0x12d + 0x1 * -0x20c6])) && (win[_0x2ca8ab(0xc0) + _0x2ca8ab(0x97)](dw, dh), devTools && Editor[_0x2ca8ab(0x9f)](_0x4849ab[_0x2ca8ab(0x10c)]));
                    }
                });
            } catch (_0xf24e7c) {
                Editor[_0x2896df(0x10b)](_0xf24e7c);
            }
        }), win['on'](_0x4849ab[_0x207fa1(0xd4)], () => {
            const _0x429064 = _0x207fa1;
            win[_0x429064(0x106)]();
        }), win['on'](_0x4849ab[_0x207fa1(0x91)], () => {
            const _0x58aca8 = _0x207fa1;
            win[_0x58aca8(0xb2)](), win = null;
            if (tray)
                tray[_0x58aca8(0xb2)]();
            tray = null;
        });
        let _0x2c65f4 = folder + (_0x207fa1(0xf0) + _0x207fa1(0xb0) + _0x207fa1(0xd0));
        _0x4849ab[_0x207fa1(0xf2)](process[_0x207fa1(0xa7)][_0x207fa1(0x11f)][_0x207fa1(0xfc)]('.')[-0x799 * -0x1 + 0xa01 + -0x119a], 0x8c6 * 0x3 + 0x132d * -0x1 + 0x60 * -0x13) && (_0x2c65f4 = folder + _0x207fa1(0x113));
        let _0xbe99d7 = path[_0x207fa1(0x11a)](__dirname, _0x4849ab[_0x207fa1(0x9c)](_0x4849ab[_0x207fa1(0x9c)](_0x4849ab[_0x207fa1(0x7f)](_0x4849ab[_0x207fa1(0x7f)](_0x2c65f4, _0x4849ab[_0x207fa1(0x104)]), Editor[_0x207fa1(0xe7) + _0x207fa1(0xb3)][_0x207fa1(0xe3) + 't']), _0x4849ab[_0x207fa1(0xfd)]), mode));
        if (u) {
            let {
                    cocos_uid: _0x2a62fa,
                    nickname: _0x31f902,
                    access_token: _0x151cca
                } = u, _0x5ae8e5 = {
                    'cocos_uid': _0x2a62fa,
                    'nickname': _0x31f902,
                    'access_token': _0x151cca
                };
            for (let _0x2a679e in _0x5ae8e5) {
                _0xbe99d7 += '&' + _0x2a679e + '=' + _0x5ae8e5[_0x2a679e];
            }
        }
        win[_0x207fa1(0x79)](_0x207fa1(0xf4) + _0xbe99d7);
    },
    'tryShowWindow'(_0x50d6da) {
        const _0xe46311 = _0x3efd8f, _0x5d7671 = {
                'hFlzX': _0xe46311(0x8a),
                'lvjUW': _0xe46311(0x110),
                'jWqqV': _0xe46311(0xdf) + _0xe46311(0x98),
                'UDDAI': _0xe46311(0x83) + 'ls',
                'xZXsu': _0xe46311(0x105) + _0xe46311(0xa1)
            };
        try {
            let _0x15a718 = nativeImage[_0xe46311(0x10e) + _0xe46311(0xc6)](path[_0xe46311(0x11a)](__dirname, _0x5d7671[_0xe46311(0xbd)]));
            _0x15a718 = _0x15a718[_0xe46311(0xd9)]({
                'width': 0x10,
                'height': 0x10
            });
            tray && tray[_0xe46311(0xb5)](_0x15a718);
            if (!tray) {
                tray = new Tray(_0x15a718), tray['on'](_0x5d7671[_0xe46311(0xd7)], function () {
                    const _0xb45c9c = _0xe46311;
                    win[_0xb45c9c(0x106)]();
                });
                let _0xd1648e = new Menu();
                _0xd1648e[_0xe46311(0xa6)](new MenuItem({
                    'label': _0x5d7671[_0xe46311(0x8e)],
                    'click': function () {
                        const _0x5406e9 = _0xe46311;
                        win && win[_0x5406e9(0xf1) + 's'][_0x5406e9(0x84) + _0x5406e9(0xbb)](_0x5406e9(0x11b) + _0x5406e9(0x94) + _0x5406e9(0x101));
                    }
                })), devTools && _0xd1648e[_0xe46311(0xa6)](new MenuItem({
                    'label': _0x5d7671[_0xe46311(0xab)],
                    'click': function () {
                        const _0x42e581 = _0xe46311;
                        win && win[_0x42e581(0xf1) + 's'][_0x42e581(0xa5) + 'ls']();
                    }
                })), tray[_0xe46311(0x9d) + _0xe46311(0xf5)](_0xd1648e);
            } else {
                if (devTools)
                    Editor[_0xe46311(0x9f)](_0x5d7671[_0xe46311(0x89)]);
            }
        } catch (_0xed9af4) {
            if (devTools)
                Editor[_0xe46311(0x10b)](_0xed9af4);
        }
        mode = _0x50d6da;
        try {
            this[_0xe46311(0x7b)]();
        } catch (_0x487aeb) {
            Editor[_0xe46311(0x10b)](_0x487aeb);
        }
    },
    'messages': {
        'previewMode'() {
            const _0x1bc6b9 = _0x3efd8f;
            if (unloaded)
                return;
            this[_0x1bc6b9(0x115) + _0x1bc6b9(0xeb)](0x1 * 0x110f + -0x810 + 0x7 * -0x149);
        },
        'buildMode'() {
            const _0x3fabca = _0x3efd8f;
            if (unloaded)
                return;
            this[_0x3fabca(0x115) + _0x3fabca(0xeb)](-0x214e + 0x6de + -0x7 * -0x3c7);
        },
        'openCustomPage'() {
            const _0x4c35a0 = _0x3efd8f;
            if (unloaded)
                return;
            this[_0x4c35a0(0x115) + _0x4c35a0(0xeb)](-0xc2f * 0x1 + -0x249a * -0x1 + -0x823 * 0x3);
        },
        'refresh'() {
            const _0x42a83a = _0x3efd8f, _0x2b2334 = { 'oqpEM': _0x42a83a(0xa4) + _0x42a83a(0xbe) + _0x42a83a(0xaf) };
            win && win[_0x42a83a(0xf1) + 's'] && win[_0x42a83a(0xf1) + 's'][_0x42a83a(0x84) + _0x42a83a(0xbb)](_0x2b2334[_0x42a83a(0x10f)]);
        }
    }
};