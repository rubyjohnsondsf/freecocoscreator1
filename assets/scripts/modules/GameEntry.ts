
import GameConst from "../ccstudio/common/GameConst";
import Component from "../ccstudio/component/Component";
import MsgHints from "../ccstudio/component/MsgHints";
import Model from "../ccstudio/data/Model";
import WindowManager from "../ccstudio/manager/WindowManager";
import WXTTUtils from "../ccstudio/manager/WXTTUtils";
import AudioMgr from "../ccstudio/utils/AudioMgr";
import Utils from "../ccstudio/utils/Utils";
import NetControl from "./net_control/script/NetControl";

const { ccclass, property } = cc._decorator;

cc.dynamicAtlasManager.enabled = true
cc.macro.CLEANUP_IMAGE_CACHE = false

@ccclass
export default class GameEntry extends Component {
    @property(cc.Node)
    ui_container: cc.Node = null;


    


    start() {

        cc.director.getPhysicsManager().enabled = false
        cc.director.getScene().name = "main";

        Model.loadData()
        cc.debug.setDisplayStats(false)
        WindowManager.Instance().register(this.ui_container)
       // WindowManager.Instance().open(GameConst.winPath.LoadingWin, null, false)
        WindowManager.Instance().open(GameConst.winPath.LoadingWin, null)

        this.playBgm()
        WXTTUtils.showShareMenu()

    }
    playBgm()
    {
        if (window['wx']) {
            window['wx'].onShow(function () {
                AudioMgr.Instance().playBGM('bg');
            })
        }
    }
}
