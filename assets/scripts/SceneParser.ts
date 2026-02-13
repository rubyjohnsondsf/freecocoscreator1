import FloorShapeEdit from "./FloorShapeEdit";

const { ccclass, property, executeInEditMode } = cc._decorator;

type BoxColliderData = {
    "boxSize": { x: number, y: number },
    "offset": { x: number, y: number },
    "isTrigger": boolean;
}

type CircleColliderData = {
    "radius": number,
    "isTrigger": boolean;
}

type EdgeColliderData = {
    "points": { x: number, y: number }[];
}

type Rigidbody2DData =
    {
        mass: number;
        bodyType: number;
        linearDrag: number;
        angularDrag: number;
        gravityScale: number;
        phyMaterial: string;
    }


type NodeData =
    {
        "nodePath": string,
        "isActive": boolean,
        "position": { "x": number, "y": number, "z": number },
        "scale": { "x": number, "y": number, "z": number },
        "rotation": { "x": number, "y": number, "z": number, "w": number },
        "sprite": string, "PixelsPerUnit": number,
        "boxCollider": BoxColliderData,
        "circleCollider": CircleColliderData,
        "edgeCollider": EdgeColliderData,
        "body": Rigidbody2DData,

        hasBody: boolean;
        hasBoxCollider: boolean;
        hasCircleCollider: boolean;
        hasEdgeCollider: boolean;
    }


@ccclass
@executeInEditMode
export default class SceneParser extends cc.Component {
    @property({ type: cc.TextAsset })
    sceneConfig: cc.TextAsset = null;

    onLoad() {
        this.node.childrenCount == 0 && this.parseSceneConfig();
        cc.view.setOrientation(cc.macro.ORIENTATION_LANDSCAPE)

        //开启物理效果
        // cc.director.getPhysicsManager().enabled = true
        // cc.director.getPhysicsManager().gravity = new cc.Vec2(0, -320);
        //  cc.director.getPhysicsManager().debugDrawFlags = cc.PhysicsManager.DrawBits.e_jointBit | cc.PhysicsManager.DrawBits.e_shapeBit;
    }

    @property
    _reloadLevel: boolean = false;

    set reloadLevel(b) {
        this._reloadLevel = false;

        this.node.destroyAllChildren();
        this.parseSceneConfig();
    }
    @property({ displayName: "重新生成关卡" })
    get reloadLevel() {
        return this._reloadLevel;
    }

    parseSceneConfig() {
        if (!this.sceneConfig) {
            console.error("场景配置文件为空");
            return;
        }

        const sceneDataList = this.sceneConfig.text.split("\r\n");
        for (let i = 0; i < sceneDataList.length; i++) {
            const sceneData = sceneDataList[i].trim();

            if (sceneData === "") continue;
            let jsondata: NodeData = JSON.parse(sceneData);

            if (jsondata.nodePath.indexOf("/Truck") != -1) continue;

            let rscale = 0.3;

            var unityToCocosRatio = jsondata.PixelsPerUnit || 100

            const position = cc.v3(jsondata.position.x * unityToCocosRatio * rscale, jsondata.position.y * unityToCocosRatio * rscale, jsondata.position.z * unityToCocosRatio * rscale);
            const scale = cc.v3(jsondata.scale.x, jsondata.scale.y, jsondata.scale.z);

            const rotation = cc.quat(jsondata.rotation.x, jsondata.rotation.y, jsondata.rotation.z, jsondata.rotation.w);
            const active = jsondata.isActive

            const node = this.findOrCreateNodeByPath(jsondata.nodePath);
            if (!node) {
                console.error("无法找到或创建节点：" + jsondata.nodePath);
                continue;
            }

            // 如果节点有Sprite组件，并且有图片路径数据
            if (jsondata.sprite != "") {
                const imagePath = jsondata.sprite
                this.loadImage(node, imagePath, () => {
                    // 更新节点的位置、缩放和旋转
                    node.setPosition(position);
                    node.setScale(scale.x * rscale, scale.y * rscale, scale.z * rscale);
                    node.setRotation(rotation);

                });
            } else {
                node.setPosition(position);
                // node.setScale(scale.x * rscale, scale.y * rscale, scale.z * rscale);
                node.setRotation(rotation);
            }


            let bodytype = cc.RigidBodyType.Dynamic
            if (jsondata.body.bodyType == 2) {
                bodytype = cc.RigidBodyType.Static
            } else if (jsondata.body.bodyType == 1) {
                bodytype = cc.RigidBodyType.Kinematic;
            }
            if (jsondata.hasBoxCollider) {
                let collider = node.getComponent(cc.PhysicsBoxCollider) == null ? node.addComponent(cc.PhysicsBoxCollider) : node.getComponent(cc.PhysicsBoxCollider)
                collider.size = cc.size(jsondata.boxCollider.boxSize.x * unityToCocosRatio, jsondata.boxCollider.boxSize.y * unityToCocosRatio);
                collider.offset = cc.v2(jsondata.boxCollider.offset.x * unityToCocosRatio * rscale, jsondata.boxCollider.offset.y * unityToCocosRatio * rscale);
                var body = node.getComponent(cc.RigidBody);
                body.enabledContactListener = jsondata.boxCollider.isTrigger;
                body.gravityScale = jsondata.body?.gravityScale || 0;
                body.angularDamping = jsondata.body?.angularDrag || 0;
                body.type = bodytype;
            } else if (jsondata.hasCircleCollider) {
                let collider = node.getComponent(cc.PhysicsCircleCollider) == null ? node.addComponent(cc.PhysicsCircleCollider) : node.getComponent(cc.PhysicsCircleCollider)
                collider.radius = jsondata.circleCollider.radius * unityToCocosRatio * rscale
                var body = node.getComponent(cc.RigidBody);
                body.enabledContactListener = jsondata.circleCollider.isTrigger;
                body.gravityScale = jsondata.body?.gravityScale || 0;
                body.angularDamping = jsondata.body?.angularDrag || 0;
                body.type = bodytype;
            } else if (jsondata.hasEdgeCollider) {

                // cc.resources.load("prefabs/FloorShapeController", cc.Prefab, (err, pre) => {
                //     if (err) {
                //         return;
                //     }
                //     let points: cc.Vec2[] = []
                //     jsondata.edgeCollider.points.forEach(a => {
                //         points.push(cc.v2(a.x * unityToCocosRatio, a.y * unityToCocosRatio))
                //     })
                //     let parent = node.parent;
                //     node.parent.destroyAllChildren();
                //     let floornode: cc.Node = cc.instantiate(pre);
                //     parent.addChild(floornode);
                //     floornode.getComponent(FloorShapeController).Draw(points)
                //     floornode.getComponentInChildren(PolygonMask).vertexes = points.reverse();
                //     let collider = floornode.getComponent(cc.PhysicsChainCollider)
                //     collider.points = points;
                //     var body = node.getComponent(cc.RigidBody);
                //     if (body) {
                //         body.type = bodytype
                //     }
                // });


                cc.resources.load("prefabs/FloorShapeEdit", cc.Prefab, (err, pre) => {
                    if (err) return;
                    let points: cc.Vec2[] = []
                    jsondata.edgeCollider.points.forEach(a => {
                        points.push(cc.v2(a.x * unityToCocosRatio * rscale, a.y * unityToCocosRatio * rscale))
                    })

                    let parent = node.parent;
                    node.parent.destroyAllChildren();
                    let floornode: cc.Node = cc.instantiate(pre);
                    parent.addChild(floornode);

                    floornode.getComponent(FloorShapeEdit).drawSegment(points)
                });
            }
            node.active = active
        }
        console.log("场景配置解析完成");
    }

    findOrCreateNodeByPath(nodePath: string): cc.Node {
        const nodeNames = nodePath.split("/");
        let parentNode = this.node;

        for (let i = 0; i < nodeNames.length; i++) {
            const nodeName = nodeNames[i];

            let childNode = parentNode.getChildByName(nodeName);
            if (!childNode) {
                childNode = new cc.Node(nodeName);

                parentNode.addChild(childNode);
            }
            parentNode = childNode;
        }

        return parentNode;
    }
    loadImage(node: cc.Node, imagePath: string, callback: Function) {
        if (!node.getComponent(cc.Sprite))
            node.addComponent(cc.Sprite)

        console.log("设置图片", imagePath)
        cc.resources.load("textures/" + imagePath, cc.SpriteFrame, (err, spriteFrame) => {
            if (err) {
                console.error("加载图片失败：" + imagePath);
                return;
            }

            const sprite = node.getComponent(cc.Sprite);
            sprite.spriteFrame = spriteFrame;
            callback();
        });
    }
}
