import GameConst from "../../ccstudio/common/GameConst";
import BaseUI from "../../ccstudio/component/BaseUI";
import Model from "../../ccstudio/data/Model";
import WindowManager from "../../ccstudio/manager/WindowManager";
import AudioMgr from "../../ccstudio/utils/AudioMgr";
import ControlPanel from "./ControlPanel";
import FollowCamera from "./FollowCamera";

const { ccclass, property } = cc._decorator;

@ccclass
export default class CarGame extends BaseUI {

    node_ui: cc.Node
    node_container: cc.Node
    private levelNode: cc.Node

    private static _instance: CarGame = null;


    static get instance() {
        return CarGame._instance;
    }

    onLoad(): void {

        //cc.PhysicsManager.FIXED_TIME_STEP=1/60 
        CarGame._instance = this
        WindowManager.Instance().register(this.node_ui)
        cc.director.getScene().name = "game";
        this.initPhysics()
        this.initVars()
    }
    initPhysics() {

        //开启物理效果
        cc.director.getPhysicsManager().enabled = true
        cc.director.getPhysicsManager().gravity = new cc.Vec2(0, -500);
        //  cc.director.getPhysicsManager().enabledAccumulator=true
        //  cc.PhysicsManager.FIXED_TIME_STEP=1/60

        //cc.director.getPhysicsManager().debugDrawFlags = cc.PhysicsManager.DrawBits.e_jointBit | cc.PhysicsManager.DrawBits.e_shapeBit;




        if (CC_DEV) {
            cc.view.setOrientation(cc.macro.ORIENTATION_LANDSCAPE)
            cc.view.resizeWithBrowserSize(true)
        }
    }
    initVars() {
        Model.game.earnCoin = 0
    }
    start() {
        //loading
        this.loadSubpackage('prefabs', () => {
            this.loadComplete()
        })

    }

    loadSubpackage(bundleName: string, callback: Function) {
        cc.assetManager.loadBundle(bundleName, (e, b) => {
            console.log(bundleName, "加载完毕1")
            callback && callback()
        })
    }
    loadComplete() {
        if (Model.game.level > GameConst.totalLevel)
            Model.game.level = GameConst.totalLevel
        let cur = Model.game.level

        cc.assetManager.getBundle('prefabs').load(`levels/level${cur}`, cc.Prefab, (error, assets: cc.Prefab) => {
            let node = cc.instantiate(assets)
            node.parent = this.node_container
            this.levelNode = node
            this.createTruck()
        })
    }
    createTruck() {
        cc.assetManager.getBundle('prefabs').load(`game/Truck`, cc.Prefab, (error, assets: cc.Prefab) => {
            let node = cc.instantiate(assets)
            node.name = 'Truck'
            node.parent = this.levelNode
            node.position = cc.v2(80, -40)

            cc.Camera.main.node.getComponent(FollowCamera).target = node
        })
    }
    isResulting: boolean = false
    //胜利
    victory() {
        if (!this.isResulting) {
            this.isResulting = true
            if (ControlPanel.instance.checkGetBouns())
                Model.game.earnCoin += GameConst.TASK_REWARD;        

            this.scheduleOnce(()=>
            {
                WindowManager.Instance().open(GameConst.winPath.ResultWin)
            },1)

            AudioMgr.Instance().playSFX('Brake')
        }
    }
}
