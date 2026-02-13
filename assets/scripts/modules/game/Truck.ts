import GameConst from "../../ccstudio/common/GameConst";
import BaseUI from "../../ccstudio/component/BaseUI";
import Model from "../../ccstudio/data/Model";
import Utils from "../../ccstudio/utils/Utils";
import CarGame from "./CarGame";
import ControlPanel from "./ControlPanel";

//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 http://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 http://web3incubators.com/kefu.html
const { ccclass, property } = cc._decorator;

@ccclass
export default class Truck extends BaseUI {



    //后车轮
    @property(cc.RigidBody)
    rear: cc.RigidBody = null

    //前车轮
    @property(cc.RigidBody)
    front: cc.RigidBody = null

    @property(cc.RigidBody)
    carBody: cc.RigidBody = null
    //移动扭矩
    moveTorque: number = 20000
    //加速扭矩
    boostTorque: number = 35000

    //ui
    sp_texture: cc.Sprite = null
    sp_sticker: cc.Sprite = null
    sp_rimB: cc.Sprite = null
    sp_rimF: cc.Sprite = null
    sp_front: cc.Sprite = null

    //固定帧率运行
    private _delta: number = 0
    private _rate = 0.016;

    //粒子
    particle_glow: cc.ParticleSystem
    particle_smoke: cc.ParticleSystem
    particle_embers: cc.ParticleSystem


    node_ItemsInTruck: cc.Node = null;

    onLoad(): void {

        this.node_ItemsInTruck.active = false;
    }

    start() {


        setTimeout(() => {
            this.node_ItemsInTruck.active = true;
            this.node_ItemsInTruck.children[Model.game.level - 1].active = true
        }, 500);

        cc.director.on(GameConst.GameEvent.UpdateItem, this.updateItem, this)
        this.updateItem()
    }


    update(dt: number): void {

        if (dt > 1) dt = 1;
        this._delta += dt
        if (this._delta < this._rate)
            return;
        if (this._delta > 5 * this._rate)
            this._delta = 5 * this._rate;

        /**修正帧率 */
        while (this._delta > this._rate) {
            this._delta -= this._rate;
            this.fixedUpdate(this._rate);
        }


    }

    fixedUpdate(dt) {
        if (!ControlPanel.instance) return



        if (ControlPanel.instance.isBoosting) {
            this.rear.angularVelocity = 0;
            this.front.angularVelocity = 0;

            this.rear.applyTorque(-this.boostTorque, true)
            this.front.applyTorque(-this.boostTorque, true)



        }
        else if (ControlPanel.instance.isForward) {
            this.rear.angularVelocity = 0;
            this.front.angularVelocity = 0;

            this.rear.applyTorque(-this.moveTorque, true)
            this.front.applyTorque(-this.moveTorque, true)


        } else if (ControlPanel.instance.isBackward) {

            this.rear.angularVelocity = 0;
            this.front.angularVelocity = 0;

            this.rear.applyTorque(this.moveTorque, true)
            this.front.applyTorque(this.moveTorque, true)

        } else {

            this.rear.angularVelocity = cc.misc.lerp(this.rear.angularVelocity, 0, 0.1)
            this.front.angularVelocity = cc.misc.lerp(this.front.angularVelocity, 0, 0.1)



        }

        if (ControlPanel.instance.isDown) {
            
            this.carBody.angularVelocity = 0;            
            this.carBody.applyTorque(-30000, true)
          
        }
        if (ControlPanel.instance.isUp) {
            this.carBody.angularVelocity = 0;            
           this.carBody.applyTorque(30000, true)
         
        }

        this.checkEffect(dt)
    }
    updateItem() {

        if (Model.game.selectedSticker > 0) {
            Utils.setSpriteFrame(this.sp_sticker, 'textures/sticker/' + Model.game.selectedSticker)
        }

        if (Model.game.selectedTexture > 0) {
            Utils.setSpriteFrame(this.sp_texture, 'textures/texture/' + Model.game.selectedTexture)
        }

        if (Model.game.selectedColor > 0) {
            Utils.setSpriteFrame(this.sp_front, 'textures/color/' + Model.game.selectedColor)
        }
        if (Model.game.selectedRim > 0) {
            Utils.setSpriteFrame(this.sp_rimB, 'textures/rim/' + Model.game.selectedRim)
            Utils.setSpriteFrame(this.sp_rimF, 'textures/rim/' + Model.game.selectedRim)
        }
    }
    protected onDestroy(): void {
        cc.director.targetOff(this)
    }

    //用于主界面假移动
    rotate() {
        cc.tween(this['sp_backTyre'].node).by(1, { angle: -180 }).repeatForever().start()
        cc.tween(this['sp_frontTyre'].node).by(1, { angle: -180 }).repeatForever().start()
    }

    onBeginContact(contact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        if (selfCollider.node.name == 'Truck' && otherCollider.node.name == 'FinishLine') {

            CarGame.instance.victory()
        }
    }


    checkEffect(dt: number) {
        if (ControlPanel.instance.isBoosting) {
            this.particle_glow.node.active = true
        } else {
            this.particle_glow.node.active = false
        }

        if (ControlPanel.instance.isBackward || ControlPanel.instance.isForward) {
            this.particle_smoke.node.active = true
        } else {
            this.particle_smoke.node.active = false
        }
    }

}
