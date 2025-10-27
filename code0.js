gdjs._49Code = {};
gdjs._49Code.localVariables = [];
gdjs._49Code.GD_9548176_9544221Objects1= [];
gdjs._49Code.GD_9548176_9544221Objects2= [];
gdjs._49Code.GD_9554540_9547019_9554268Objects1= [];
gdjs._49Code.GD_9554540_9547019_9554268Objects2= [];
gdjs._49Code.GDNewSpriteObjects1= [];
gdjs._49Code.GDNewSpriteObjects2= [];
gdjs._49Code.GDNewSprite2Objects1= [];
gdjs._49Code.GDNewSprite2Objects2= [];
gdjs._49Code.GDNewSprite3Objects1= [];
gdjs._49Code.GDNewSprite3Objects2= [];
gdjs._49Code.GD_9549828_9553076_9550612Objects1= [];
gdjs._49Code.GD_9549828_9553076_9550612Objects2= [];
gdjs._49Code.GD_95950Objects1= [];
gdjs._49Code.GD_95950Objects2= [];
gdjs._49Code.GD_9549324_9547560_9544480Objects1= [];
gdjs._49Code.GD_9549324_9547560_9544480Objects2= [];
gdjs._49Code.GDNewSprite4Objects1= [];
gdjs._49Code.GDNewSprite4Objects2= [];


gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._49Code.GDNewSpriteObjects1});
gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GD_95959549324_95959547560_95959544480Objects1Objects = Hashtable.newFrom({"사마귀": gdjs._49Code.GD_9549324_9547560_9544480Objects1});
gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._49Code.GDNewSpriteObjects1});
gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs._49Code.GDNewSprite2Objects1});
gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._49Code.GDNewSpriteObjects1});
gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs._49Code.GDNewSprite4Objects1});
gdjs._49Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._49Code.GDNewSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._49Code.GDNewSpriteObjects1.length;i<l;++i) {
    if ( gdjs._49Code.GDNewSpriteObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs._49Code.GDNewSpriteObjects1[k] = gdjs._49Code.GDNewSpriteObjects1[i];
        ++k;
    }
}
gdjs._49Code.GDNewSpriteObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._49Code.GDNewSpriteObjects1 */
{for(var i = 0, len = gdjs._49Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs._49Code.GDNewSpriteObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._49Code.GDNewSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._49Code.GDNewSpriteObjects1.length;i<l;++i) {
    if ( !(gdjs._49Code.GDNewSpriteObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_0 = true;
        gdjs._49Code.GDNewSpriteObjects1[k] = gdjs._49Code.GDNewSpriteObjects1[i];
        ++k;
    }
}
gdjs._49Code.GDNewSpriteObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._49Code.GDNewSpriteObjects1 */
{for(var i = 0, len = gdjs._49Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs._49Code.GDNewSpriteObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._49Code.GDNewSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._49Code.GDNewSpriteObjects1.length;i<l;++i) {
    if ( gdjs._49Code.GDNewSpriteObjects1[i].getY() > 1080 ) {
        isConditionTrue_0 = true;
        gdjs._49Code.GDNewSpriteObjects1[k] = gdjs._49Code.GDNewSpriteObjects1[i];
        ++k;
    }
}
gdjs._49Code.GDNewSpriteObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._49Code.GDNewSpriteObjects1 */
{for(var i = 0, len = gdjs._49Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs._49Code.GDNewSpriteObjects1[i].setPosition(-(152),469);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._49Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("사마귀"), gdjs._49Code.GD_9549324_9547560_9544480Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSpriteObjects1Objects, gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GD_95959549324_95959547560_95959544480Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._49Code.GDNewSpriteObjects1 */
{for(var i = 0, len = gdjs._49Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs._49Code.GDNewSpriteObjects1[i].setPosition(-(152),469);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._49Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._49Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSpriteObjects1Objects, gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSprite2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._49Code.GDNewSprite2Objects1 */
gdjs.copyArray(runtimeScene.getObjects("_0"), gdjs._49Code.GD_95950Objects1);
{for(var i = 0, len = gdjs._49Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._49Code.GDNewSprite2Objects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs._49Code.GD_95950Objects1.length ;i < len;++i) {
    gdjs._49Code.GD_95950Objects1[i].getBehavior("Text").setText(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().get("score")));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._49Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._49Code.GDNewSprite4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSpriteObjects1Objects, gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSprite4Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "2", false);
}
}

}


};

gdjs._49Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._49Code.GD_9548176_9544221Objects1.length = 0;
gdjs._49Code.GD_9548176_9544221Objects2.length = 0;
gdjs._49Code.GD_9554540_9547019_9554268Objects1.length = 0;
gdjs._49Code.GD_9554540_9547019_9554268Objects2.length = 0;
gdjs._49Code.GDNewSpriteObjects1.length = 0;
gdjs._49Code.GDNewSpriteObjects2.length = 0;
gdjs._49Code.GDNewSprite2Objects1.length = 0;
gdjs._49Code.GDNewSprite2Objects2.length = 0;
gdjs._49Code.GDNewSprite3Objects1.length = 0;
gdjs._49Code.GDNewSprite3Objects2.length = 0;
gdjs._49Code.GD_9549828_9553076_9550612Objects1.length = 0;
gdjs._49Code.GD_9549828_9553076_9550612Objects2.length = 0;
gdjs._49Code.GD_95950Objects1.length = 0;
gdjs._49Code.GD_95950Objects2.length = 0;
gdjs._49Code.GD_9549324_9547560_9544480Objects1.length = 0;
gdjs._49Code.GD_9549324_9547560_9544480Objects2.length = 0;
gdjs._49Code.GDNewSprite4Objects1.length = 0;
gdjs._49Code.GDNewSprite4Objects2.length = 0;

gdjs._49Code.eventsList0(runtimeScene);
gdjs._49Code.GD_9548176_9544221Objects1.length = 0;
gdjs._49Code.GD_9548176_9544221Objects2.length = 0;
gdjs._49Code.GD_9554540_9547019_9554268Objects1.length = 0;
gdjs._49Code.GD_9554540_9547019_9554268Objects2.length = 0;
gdjs._49Code.GDNewSpriteObjects1.length = 0;
gdjs._49Code.GDNewSpriteObjects2.length = 0;
gdjs._49Code.GDNewSprite2Objects1.length = 0;
gdjs._49Code.GDNewSprite2Objects2.length = 0;
gdjs._49Code.GDNewSprite3Objects1.length = 0;
gdjs._49Code.GDNewSprite3Objects2.length = 0;
gdjs._49Code.GD_9549828_9553076_9550612Objects1.length = 0;
gdjs._49Code.GD_9549828_9553076_9550612Objects2.length = 0;
gdjs._49Code.GD_95950Objects1.length = 0;
gdjs._49Code.GD_95950Objects2.length = 0;
gdjs._49Code.GD_9549324_9547560_9544480Objects1.length = 0;
gdjs._49Code.GD_9549324_9547560_9544480Objects2.length = 0;
gdjs._49Code.GDNewSprite4Objects1.length = 0;
gdjs._49Code.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['_49Code'] = gdjs._49Code;
