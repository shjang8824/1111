gdjs._50Code = {};
gdjs._50Code.localVariables = [];
gdjs._50Code.GDNewTextObjects1= [];
gdjs._50Code.GDNewTextObjects2= [];
gdjs._50Code.GDNewSpriteObjects1= [];
gdjs._50Code.GDNewSpriteObjects2= [];


gdjs._50Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs._50Code.GDNewTextObjects1);
{for(var i = 0, len = gdjs._50Code.GDNewTextObjects1.length ;i < len;++i) {
    gdjs._50Code.GDNewTextObjects1[i].getBehavior("Text").setText("You've got" + " " + gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().get("score")) + " " + "points!");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
}

}


};

gdjs._50Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._50Code.GDNewTextObjects1.length = 0;
gdjs._50Code.GDNewTextObjects2.length = 0;
gdjs._50Code.GDNewSpriteObjects1.length = 0;
gdjs._50Code.GDNewSpriteObjects2.length = 0;

gdjs._50Code.eventsList0(runtimeScene);
gdjs._50Code.GDNewTextObjects1.length = 0;
gdjs._50Code.GDNewTextObjects2.length = 0;
gdjs._50Code.GDNewSpriteObjects1.length = 0;
gdjs._50Code.GDNewSpriteObjects2.length = 0;


return;

}

gdjs['_50Code'] = gdjs._50Code;
