
import GameConst from "../../ccstudio/common/GameConst";
import UIPool from "../../ccstudio/common/UIPool";
import BaseUI from "../../ccstudio/component/BaseUI";
import CountdownLabel from "../../ccstudio/component/CountDownLabel";
import Model from "../../ccstudio/data/Model";
import WindowManager from "../../ccstudio/manager/WindowManager";
import AudioMgr from "../../ccstudio/utils/AudioMgr";
import Utils from "../../ccstudio/utils/Utils";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ControlPanel extends BaseUI {

    node_foward: cc.Node
    node_back: cc.Node
    node_up: cc.Node
    node_down: cc.Node
    node_booster: cc.Node

    isForward: boolean = false
    isBackward: boolean = false
    isDown: boolean = false
    isUp: boolean = false
    private _isBooster: boolean = false
    isBoosting: boolean = false

    sp_bar: cc.Sprite = null
    node_coins: cc.Node = null

    pool_coin: UIPool = null
    pool_booster: UIPool = null
    txt_coin: cc.Label = null
    txt_level: cc.Label = null

    timer_time: CountdownLabel = null
    txt_task_reward: cc.Label = null;


    private static _instance: ControlPanel = null;
    onLoad(): void {
        super.onLoad()
        this.txt_task_reward.string = GameConst.TASK_REWARD + "";
        ControlPanel._instance = this
    }

    static get instance() {
        return ControlPanel._instance;
    }

    start() {
        this.registerButtonEvent(this.node_foward, 'onButtonPressForward', 'onButtonReleaseForward');
        this.registerButtonEvent(this.node_back, 'onButtonPressBackward', 'onButtonReleaseBackward');
        this.registerButtonEvent(this.node_up, 'onButtonPressUp', 'onButtonReleaseUp');
        this.registerButtonEvent(this.node_down, 'onButtonPressDown', 'onButtonReleaseDown');
        this.registerButtonEvent(this.node_booster, 'onButtonPressBooster', 'onButtonReleaseBooster');

        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_UP, this.onKeyUp, this);


        this.updateCoin()
        this.updateLevel()

    }


    onKeyDown(event) {
        switch (event.keyCode) {
            case cc.macro.KEY.w:
                this.onButtonPressUp();
                break;
            case cc.macro.KEY.a:
                this.onButtonPressBackward();
                break;
            case cc.macro.KEY.s:
                this.onButtonPressDown()
                break;
            case cc.macro.KEY.d:
                this.onButtonPressForward();
                break;
            case cc.macro.KEY.space:
                this.onButtonPressBooster()
                break;
        }
    }

    onKeyUp(event) {
        switch (event.keyCode) {
            case cc.macro.KEY.w:
                this.onButtonReleaseUp()
                break;
            case cc.macro.KEY.a:
                this.onButtonReleaseBackward();
                break;
            case cc.macro.KEY.s:
                this.onButtonReleaseDown();
                break;
            case cc.macro.KEY.d:
                this.onButtonReleaseForward();
                break;
            case cc.macro.KEY.space:
                this.onButtonReleaseBooster()
                break;
        }
    }

    protected onDestroy(): void {
        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_UP, this.onKeyUp, this);
    }
    registerButtonEvent(button: cc.Node, onPress: string, onRelease: string) {
        button.on(cc.Node.EventType.TOUCH_START, this[onPress], this);
        button.on(cc.Node.EventType.TOUCH_END, this[onRelease], this);
        button.on(cc.Node.EventType.TOUCH_CANCEL, this[onRelease], this);
    }

    onButtonPressForward() {
        this.updateTime()
        this.isForward = true;
        AudioMgr.Instance().playSFX('EngineSound')
    }

    onButtonReleaseForward() {
        this.isForward = false;
        AudioMgr.Instance().stopSFXByName('EngineSound')
    }

    onButtonPressBackward() {
        this.isBackward = true;
        this.updateTime()
        AudioMgr.Instance().playSFX('EngineSound')
    }

    onButtonReleaseBackward() {
        this.isBackward = false;
        AudioMgr.Instance().stopSFXByName('EngineSound')
    }

    onButtonPressUp() {
        this.isUp = true;
    }

    onButtonReleaseUp() {
        this.isUp = false;
    }

    onButtonPressDown() {
        this.isDown = true;
    }

    onButtonReleaseDown() {
        this.isDown = false;
    }
    onButtonPressBooster() {
        this._isBooster = true


        if(this.sp_bar.fillRange > 0)
        {
            AudioMgr.Instance().playSFX('nitro')
        }else
        {
            cc.tween(this['node_bosster_icon']).to(0.25,{scale:1.3}).to(0.25,{scale:1}).start()
        }
       
    }

    onButtonReleaseBooster() {
        this._isBooster = false
        this.isBoosting = false
        AudioMgr.Instance().stopSFXByName('nitro')
    }

    update(dt) {
        if (this._isBooster && this.sp_bar.fillRange > 0) {
            this.sp_bar.fillRange -= dt * 0.3
            this.isBoosting = true
            if (this.sp_bar.fillRange < 0) {
                this.sp_bar.fillRange = 0
                this.onButtonReleaseBooster()
            }
        }
    }
    addBooster() {
        this.sp_bar.fillRange = 1
    }
    flyCoin(startNode: cc.Node) {
        let fromPos = Utils.convetOtherNodeSpaceAR(startNode, cc.find('Canvas'))
        fromPos = fromPos.sub(cc.Camera.main.node.position)

        let targetPos = Utils.convetOtherNodeSpaceAR(this.node_coins, cc.find('Canvas'))
        let coin = this.pool_coin.get()
        coin.group = 'ui'
        coin.parent = cc.find('Canvas')
        coin.position = fromPos

        let controlPos = fromPos.add(targetPos).mul(0.5).add(cc.v2(0, 200))

        const bezier = cc.bezierTo(0.6, [fromPos, controlPos, targetPos]);
        cc.tween(coin).then(bezier).call(() => {
            Model.game.earnCoin++
            this.updateCoin()
            this.pool_coin.put(coin)
            cc.tween(this.node_coins).to(0.1, { scale: 1.3 }).to(0.1, { scale: 1 }).start()
        }).start()


    }
    flyBooster(startNode: cc.Node) {
        this.addBooster()
        let fromPos = Utils.convetOtherNodeSpaceAR(startNode, cc.find('Canvas'))
        fromPos = fromPos.sub(cc.Camera.main.node.position)

        let targetPos = Utils.convetOtherNodeSpaceAR(this['node_bosster_icon'], cc.find('Canvas'))
        let coin = this.pool_booster.get()
        coin.group = 'ui'
        coin.parent = cc.find('Canvas')
        coin.position = fromPos

        let controlPos = fromPos.add(targetPos).mul(0.5).add(cc.v2(0, 200))

        const bezier = cc.bezierTo(0.6, [fromPos, controlPos, targetPos]);
        cc.tween(coin).then(bezier).call(() => {
            this.pool_booster.put(coin)
            cc.tween(this['node_bosster_icon']).to(0.1, { scale: 1.5 }).to(0.1, { scale: 1 }).start()
        }).start()


    }
    updateCoin() {
        this.txt_coin.string = Model.game.earnCoin + ''
    }
    updateLevel() {
        this.txt_level.string = `第${Model.game.level}关`
    }
    private _start: boolean = false;
    updateTime() {
        if (this._start) return;
        this._start = true;
        this.timer_time.startCountdown(60, () => {
            this.timer_time.node.parent.active = false
        },(val)=>
        {
            if(val==10)
            {
                this['node_time_warnning'].active=true
                this['txt_task_reward'].node.color=cc.color(255,0,0)
                this['txt_task_reward'].getComponent(cc.LabelOutline).color=cc.color(255,250,250)
            }
        })
    }
    onBtnClicked(e: any, name: string): void {
        if (name == 'btn_home') {
            cc.director.loadScene('main')
        } else if (name == 'btn_pause') {
            this.timer_time.pause = true;
            WindowManager.Instance().open(GameConst.winPath.PauseWin, null, () => {
                this.timer_time.pause = false;
            })
        }
    }
    //检测是否获得额外金币
    checkGetBouns() {
        return this.timer_time.node.parent.active
    }
}
