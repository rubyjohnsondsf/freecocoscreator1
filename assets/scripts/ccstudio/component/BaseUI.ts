import CountDownLabel from "./CountDownLabel";
import LinkPrefab from "./LinkPrefab";


const { ccclass, property } = cc._decorator;

@ccclass
export default class BaseUI extends cc.Component {
    onLoad() { }

    constructor() {
        super()
        this.inject()
    }
    protected inject() {
        let oldOnLoad = this.onLoad;
        this.onLoad = () => {
            this.autoMapping(this.node)
            if (oldOnLoad) oldOnLoad.call(this);
        }
    }


    autoMapping(node: cc.Node) {
        let info = node.name.split('_')
        if (info.length > 1) {
            let name = node.name
            let type = info[0]
            switch (type) {
                case 'node':
                    this[name] = node
                    break
                case 'btn':
                    this[name] = node.getComponent(cc.Button)
                    if (this[name]) {
                        var eventHandler = new cc.Component.EventHandler();
                        eventHandler.target = this.node;
                        eventHandler.component = cc.js.getClassName(this);
                        eventHandler.handler = "onBtnClicked";
                        eventHandler.customEventData = name;
                        var clickEvents = node.getComponent(cc.Button).clickEvents;
                        clickEvents.push(eventHandler);
                    }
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
                    //this[name] = node.getComponent(List)
                    break
                case "pool":
                    this[name] = node.getComponent('UIPool')
                    break
                case "timer":
                    this[name] = node.getComponent(CountDownLabel)
                    break
                case "particle":
                    this[name] = node.getComponent(cc.ParticleSystem)
                    break

            }
        }
        for (const item of node.children) {
            this.autoMapping(item)
        }
    }

    onBtnClicked(e, name: string) {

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


    public SetSpriteUrl(name: string, url: string) {
        if (!window['wx'] && !window['tt'] && !window['qq']) return;

        if (url && url != "") {
            var tmp = this.GetGameObject(name);
            if (tmp) {
                cc.loader.load({ url, type: 'jpg' }, (err, tex) => {
                    if (!err) {
                        if (!cc.isValid(tmp)) return;
                        tmp.getComponent(cc.Sprite).spriteFrame = new cc.SpriteFrame(tex);
                    }
                });
            }
        }
        else {
            if (this.GetSprite(name))
                this.GetSprite(name).spriteFrame = null;
        }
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