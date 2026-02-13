import GameConst from "../common/GameConst";
import AudioMgr from "../utils/AudioMgr";
import GameModel from "./GameModel";

export default class Model {
    //暂时就一个数据模型
    public static game: GameModel = new GameModel();

    public static save(bRemote: boolean = false) {
        var obj = {}
        obj['game'] = Model.game.getData()
        //  obj['level'] = Model.level.getUploadData()

        Model.savedata(obj, bRemote)
    }

    public static getGameData() {
        let strdata = cc.sys.localStorage.getItem(GameConst.localDataKey);
        return strdata;
    }

    public static loadData() {
        var localdata = cc.sys.localStorage.getItem(GameConst.localDataKey);
        if (localdata) {
            localdata = JSON.parse(localdata);
            console.log('本地数据', localdata)
            Model.game.setData(localdata['game'])
            // Model.level.setData(localdata['level'])

        }
        else {
            //没有档案重置下音乐开关
            cc.sys.localStorage.setItem("bgmVolume", AudioMgr.DEFAULT_VOLUME);
            cc.sys.localStorage.setItem("sfxVolume", AudioMgr.DEFAULT_VOLUME);
            cc.sys.localStorage.setItem("vibrate", 1);

            AudioMgr.Instance().sfxVolume = AudioMgr.DEFAULT_VOLUME;
            AudioMgr.Instance().bgmVolume = AudioMgr.DEFAULT_VOLUME;
            AudioMgr.Instance().vibrate = 1;

        }
    }

    //本地存数据
    private static savedata(data, bRemote: boolean = false) {
        var strdata = JSON.stringify(data);
        cc.sys.localStorage.setItem(GameConst.localDataKey, strdata);
        data.game = {}
    }
}