import AudioMgr from "../../ccstudio/utils/AudioMgr";
import ControlPanel from "./ControlPanel";

const {ccclass, property} = cc._decorator;

//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 http://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 http://web3incubators.com/kefu.html
@ccclass
export default class Booster extends cc.Component {

    onBeginContact(contact, selfCollider:cc.PhysicsCollider, otherCollider:cc.PhysicsCollider) {       
        if (selfCollider.node.name == 'Booster' && otherCollider.node.name == 'Truck') {//暂时叫这个名字
            AudioMgr.Instance().playSFX('NiroCollect')
            ControlPanel.instance.flyBooster(this.node)
            this.node.destroy()
            
        }
    }
}
