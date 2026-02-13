const _0x4ad2 = [
    'saveConfig',
    'join',
    '4527043ZABlGf',
    'readConfig',
    '961047wcNIlS',
    'readFileSy',
    '37zdUaWG',
    'writeFileS',
    'parse',
    '10719nKSQIV',
    'nspector-c',
    'path',
    'ync',
    '212tjDvxQ',
    'nyGKI',
    'existsSync',
    '3917njWcSJ',
    '326emqdsE',
    '938855RjzKcg',
    '../cocos-i',
    '1CfoNUQ',
    'stringify',
    'onfig.json',
    'config.jso',
    'utf-8',
    '1DRtEuw',
    '2963qqrjmc',
    '1412981wGxnOX',
    'chZCH'
];
const _0x2562af = _0x1d84;
(function (_0x53f579, _0x1653af) {
    const _0x9953b1 = _0x1d84;
    while (!![]) {
        try {
            const _0x390a12 = -parseInt(_0x9953b1(0x1b8)) + parseInt(_0x9953b1(0x1cc)) + -parseInt(_0x9953b1(0x1c0)) * parseInt(_0x9953b1(0x1c3)) + parseInt(_0x9953b1(0x1b1)) * -parseInt(_0x9953b1(0x1be)) + -parseInt(_0x9953b1(0x1c7)) * parseInt(_0x9953b1(0x1b7)) + parseInt(_0x9953b1(0x1ca)) * -parseInt(_0x9953b1(0x1cb)) + -parseInt(_0x9953b1(0x1b6)) * -parseInt(_0x9953b1(0x1bc));
            if (_0x390a12 === _0x1653af)
                break;
            else
                _0x53f579['push'](_0x53f579['shift']());
        } catch (_0x1f1aa6) {
            _0x53f579['push'](_0x53f579['shift']());
        }
    }
}(_0x4ad2, -0xd5a4a + 0x15a3 + 0x10 * 0x19534));
function _0x1d84(_0x2e4e90, _0x5d7f64) {
    _0x2e4e90 = _0x2e4e90 - (-0x4 * 0x727 + -0x1 * -0x16c5 + 0x787);
    let _0x477d03 = _0x4ad2[_0x2e4e90];
    return _0x477d03;
}
let fs = require('fs'), path = require(_0x2562af(0x1c5)), _configPath = path[_0x2562af(0x1bb)](__dirname, _0x2562af(0x1b4) + 'n'), __parentConfig = path[_0x2562af(0x1bb)](__dirname, _0x2562af(0x1b0) + _0x2562af(0x1c4) + _0x2562af(0x1b3));
global[_0x2562af(0x1bd)] = () => {
    const _0x44d252 = _0x2562af, _0x1c0f0e = { 'chZCH': _0x44d252(0x1b5) };
    let _0x26b800 = '';
    return fs[_0x44d252(0x1c9)](__parentConfig) ? _0x26b800 = fs[_0x44d252(0x1bf) + 'nc'](__parentConfig, { 'encoding': _0x1c0f0e[_0x44d252(0x1b9)] }) : _0x26b800 = fs[_0x44d252(0x1bf) + 'nc'](_configPath, { 'encoding': _0x1c0f0e[_0x44d252(0x1b9)] }), JSON[_0x44d252(0x1c2)](_0x26b800);
}, global[_0x2562af(0x1ba)] = _0x213b96 => {
    const _0x33b7e0 = _0x2562af, _0x18bfd1 = { 'nyGKI': _0x33b7e0(0x1b5) };
    let _0x4e0c8f = JSON[_0x33b7e0(0x1b2)](_0x213b96);
    fs[_0x33b7e0(0x1c1) + _0x33b7e0(0x1c6)](__parentConfig, _0x4e0c8f, { 'encoding': _0x18bfd1[_0x33b7e0(0x1c8)] });
};