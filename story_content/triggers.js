function ExecuteScript(strId)
{
  switch (strId)
  {
      case "65k7dn1R5h6":
        Script1();
        break;
      case "5VJLouPlvvG":
        Script2();
        break;
      case "5ahJul8G44g":
        Script3();
        break;
      case "61pTcErvNrU":
        Script4();
        break;
      case "5fDE65ALcJO":
        Script5();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  player.once(() => {
const target = object('6lRStr2uiaK');
const duration = 2000;
const easing = 'ease-out';
const id = '5o87ipEl9o8';
const pulseAmount = 0.1;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script2 = function()
{
  player.once(() => {
const target = object('5i7FyUs6QdC');
const duration = 2000;
const easing = 'ease-out';
const id = '6FNGqJQHHHV';
const pulseAmount = 0.1;
const delay = 5000;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script3 = function()
{
  player.once(() => {
const target = object('5i7FyUs6QdC');
const duration = 2000;
const easing = 'ease-out';
const id = '6FNGqJQHHHV';
const pulseAmount = 0.1;
const delay = 10000;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script4 = function()
{
  player.once(() => {
const target = object('5i7FyUs6QdC');
const duration = 2000;
const easing = 'ease-out';
const id = '6FNGqJQHHHV';
const pulseAmount = 0.1;
const delay = 15000;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script5 = function()
{
  player.once(() => {
const target = object('5i7FyUs6QdC');
const duration = 2000;
const easing = 'ease-out';
const id = '6FNGqJQHHHV';
const pulseAmount = 0.1;
const delay = 20000;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

};
