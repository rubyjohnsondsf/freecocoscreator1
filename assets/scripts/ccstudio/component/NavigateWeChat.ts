import WXTTUtils, { NavigateItem } from "../manager/WXTTUtils";
import Utils from "../utils/Utils";
import Component from "./Component";

const { ccclass, property } = cc._decorator;

@ccclass
export default class NavigateWeChat extends Component {
    lbl_name: cc.Label = null;
    sp_icon: cc.Sprite = null;
    btn_jump: cc.Button = null;


    start() {
        let t = cc.tween(this.node.getChildByName("New Node"))
        cc.tween(this.node.getChildByName("New Node")).sequence(t.to(1, { scale: 1.05 }), t.to(1, { scale: 0.95 })).repeatForever().start();
    }

    onBtnClicked(event: any, customEventData: any) {
        var btnName = event.target.name;
        switch (btnName) {
            case "btn_jump":
                WXTTUtils.navigateToMiniGame(this.navigateData);
                break;
        }
    }


    private navigateData: NavigateItem = null;
    onEnable() {
        this.lbl_name.node.active = false;
        this.sp_icon.node.active = false;
        this.btn_jump.node.active = false;

        if (WXTTUtils.navigatedata) {
            let navigatedata = WXTTUtils.navigatedata;
            let { list, hideApps } = navigatedata;
            if (hideApps.indexOf(WXTTUtils.APPID) != -1) return;

            list = list.filter(a => {
                return a.appId != WXTTUtils.APPID;
            });

            let weigths = [];
            list.forEach(a => {
                weigths.push(a.weight);
            })
            if (list.length == 0) return;
            let index = Utils.weight(weigths);
            let item = list[index];

            this.navigateData = item;
            item.iconPath = Utils.shuffle(item.iconPath)
            this.setSpriteUrl(this.sp_icon, item.iconPath[0])
            this.lbl_name.string = item.name;


            this.lbl_name.node.active = true;
            this.sp_icon.node.active = true;
            this.btn_jump.node.active = true;
        }
    }

}
