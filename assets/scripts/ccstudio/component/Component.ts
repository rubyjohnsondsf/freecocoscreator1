
import { EventManager } from "../manager/EventManager";
import Utils from "../utils/Utils";
import LinkPrefab from "./LinkPrefab";

const { ccclass, property } = cc._decorator;

/**onDisable会自动清空注册得事件 */
@ccclass
export default class Component extends cc.Component {
    constructor() {
        super();
        this.inject();
    }


    private inject() {
        let oldOnLoad = this.onLoad;
        this.onLoad = () => {
            if (oldOnLoad) oldOnLoad.call(this);
            this.autoMapping(this.node);
            this.afteronLoad()
        }

        let oldOnDisable = this.onDisable;
        this.onDisable = () => {
            this.RemoveAllEventTrigger();
            if (oldOnDisable) oldOnDisable.call(this);
        }
    }

    protected afteronLoad() {

    }


    protected AddEventTrigger(eventName: string, listener: Function) {
        EventManager.Inst.on(eventName, this, listener);
    }

    protected RemoveEventTrigger(eventName: string, listener: Function) {
        EventManager.Inst.off(eventName, this, listener);
    }

    protected RemoveAllEventTrigger() {
        EventManager.Inst.offAllCaller(this);
    }

    protected addClick(node: cc.Node, onClickFunName: string = null) {
        var eventHandler = new cc.Component.EventHandler();
        eventHandler.target = this.node;
        eventHandler.component = cc.js.getClassName(this);
        eventHandler.handler = onClickFunName || "onBtnClicked";
        eventHandler.customEventData = node.name;
        var clickEvents = node.getComponent(cc.Button).clickEvents;
        clickEvents.push(eventHandler);
    }

    autoMapping(node: cc.Node) {
        let info = node.name.split('_')
        if (info.length > 1) {
            let name = node.name
            let type = info[0];
            //不声明null不赋值
            if (this[name] != null) return;
            switch (type) {
                case 'btn':
                    this[name] = node.getComponent(cc.Button)
                    if (this[name]) this.addClick(node);
                    break
                case 'progress':
                    this[name] = node.getComponent(cc.ProgressBar)
                    break
                case 'txt':
                case 'lbl':
                    this[name] = node.getComponent(cc.Label)
                    break
                case 'sp':
                    this[name] = node.getComponent(cc.Sprite)
                    break
                case 'spine':
                    this[name] = node.getComponent(sp.Skeleton)
                    break
                case 'link':
                    this[name] = node.getComponent(LinkPrefab)
                    break
                case 'toggle':
                case 'tog':
                    this[name] = node.getComponent(cc.Toggle);
                    if (this[name]) {
                        var eventHandler = new cc.Component.EventHandler();
                        eventHandler.target = this.node;
                        eventHandler.component = cc.js.getClassName(this);
                        eventHandler.handler = "onBtnClicked";
                        eventHandler.customEventData = name;
                        var clickEvents = node.getComponent(cc.Toggle).clickEvents;
                        clickEvents.push(eventHandler);
                    }
                    break
                case 'toc':
                    this[name] = node.getComponent(cc.ToggleContainer);
                    break;
                case 'page':
                    this[name] = node.getComponent(cc.PageView)
                    break
                case 'list':
                    this[name] = node.getComponent(cc.ScrollView)
                    break
                case 'node':
                    this[name] = node
                    break
                default:
                    this[name] = node
                    break;

            }
        }

        for (const item of node.children) {
            this.autoMapping(item)
        }
    }

    setSpriteUrl(sp: cc.Sprite, iconUrl: string) {
        cc.assetManager.loadRemote(iconUrl, function (err, texture: cc.Texture2D) {
            if (err) return;
            const spriteFrame = new cc.SpriteFrame();
            spriteFrame.setTexture(texture);
            // const picTexture = new cc.Texture2D();
            // picTexture.image = texture;
            // spriteFrame.texture = picTexture;
            sp.spriteFrame = spriteFrame;
        });
    }

    private _findInChildren(node: cc.Node, name: string): cc.Node {
        var x = node.getChildByName(name);
        if (x) return x;
        if (node.childrenCount == 0) return null;

        for (var i = 0; i < node.childrenCount; ++i) {
            var tmp = this._findInChildren(node.children[i], name);
            if (tmp) return tmp;
        }
        return null;
    }

    private m_objects: Map<string, cc.Node> = new Map<string, cc.Node>();

    protected setSpriteFrame(_sp: cc.Sprite, path: string, bundle: string,callback=null) {
        return Utils.loadResSync(path, bundle, cc.SpriteFrame).then((res: cc.SpriteFrame) => {
            if (_sp.isValid)
                _sp.spriteFrame = res;
            callback&&callback()

        })
    }


    public GetGameObject(name: string, node: cc.Node = null, refind: boolean = false): cc.Node {
        if (!node) node = this.node;
        if (!cc.isValid(node)) return null;
        if (!refind) {
            if (this.m_objects && this.m_objects.has(name)) return this.m_objects[name];
            if (name == node.name) return node;
        }

        if (name.indexOf("/") != -1) {
            var tmp = cc.find(name, node);
            if (tmp) this.m_objects[name] = tmp;
            return tmp;
        }
        else {
            var tmp = this._findInChildren(node, name);
            if (tmp) this.m_objects[name] = tmp;
            return tmp;
        }
    }

    public GetSkeleton(name: string): sp.Skeleton {
        if (this.m_objects && this.m_objects.has(name)) return this.m_objects[name].getComponent(sp.Skeleton);
        var tmp = this.GetGameObject(name);
        if (tmp) return tmp.getComponent(sp.Skeleton);
        return null;
    }

    public GetSprite(name: string): cc.Sprite {
        if (this.m_objects && this.m_objects.has(name)) return this.m_objects[name].getComponent(cc.Sprite);
        var tmp = this.GetGameObject(name);
        if (tmp) return tmp.getComponent(cc.Sprite);
        return null;
    }


    public GetText(name: string): cc.Label {
        if (this.m_objects && this.m_objects.has(name)) return this.m_objects[name].getComponent(cc.Label);
        var tmp = this.GetGameObject(name);
        if (tmp) return tmp.getComponent(cc.Label);
        return null;
    }

    public GetProgressBar(name: string): cc.ProgressBar {
        if (this.m_objects && this.m_objects.has(name)) return this.m_objects[name].getComponent(cc.ProgressBar);
        var tmp = this.GetGameObject(name);
        if (tmp) return tmp.getComponent(cc.ProgressBar);
        return null;
    }

    public GetButton(name: string): cc.Button {
        if (this.m_objects && this.m_objects.has(name)) return this.m_objects[name].getComponent(cc.Button);
        var tmp = this.GetGameObject(name);
        if (tmp) return tmp.getComponent(cc.Button);
        return null;
    }

    public GetInputField(name: string): cc.EditBox {
        if (this.m_objects && this.m_objects.has(name)) return this.m_objects[name].getComponent(cc.EditBox);
        var tmp = this.GetGameObject(name);
        if (tmp) return tmp.getComponent(cc.EditBox);
        return null;
    }

    public GetSlider(name: string): cc.Slider {
        if (this.m_objects && this.m_objects.has(name)) return this.m_objects[name].getComponent(cc.Slider);
        var tmp = this.GetGameObject(name);
        if (tmp) return tmp.getComponent(cc.Slider);
        return null;
    }

    public SetText(TextID: string, content: string) {
        if (this.GetText(TextID))
            this.GetText(TextID).string = content;
    }

    public SetInputText(TextID: string, content: string) {
        if (this.GetInputField(TextID))
            this.GetInputField(TextID).string = content;
    }

    public SetProgressBar(TextID: string, p: number) {
        if (this.GetProgressBar(TextID))
            this.GetProgressBar(TextID).progress = p;
    }

    getChildByName(path, node) {
        return cc.find(path, node || this.node);
    }

}