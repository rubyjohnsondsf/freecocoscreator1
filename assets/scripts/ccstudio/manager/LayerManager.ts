import WindowManager from "./WindowManager";

export default class LayerManager {
	public container: cc.Node;
	public sceneLayer: cc.Node;
	public uiLayer: cc.Node;
	public windowLayer: cc.Node;
	public alertLayer: cc.Node;




	public init(container: cc.Node): void {
		this.container = container



		this.sceneLayer = container.getChildByName('layer_scene')
		
		//this.container.addChild(this.sceneLayer);

		this.uiLayer = container.getChildByName('layer_ui') 
		//this.container.addChild(this.uiLayer);

		this.windowLayer = container.getChildByName('layer_win')
		//this.container.addChild(this.windowLayer);


		this.alertLayer = container.getChildByName('layer_alert')
		//this.container.addChild(this.alertLayer);



	}
	getNode()
	{
		let node=new cc.Node()
		let widget=node.addComponent(cc.Widget)
		widget.top=widget.left=widget.bottom=widget.right=0
		widget.updateAlignment()
		return node
	}
}