/* DEFINE */
const DIG_AMOUNT_MIN = 800;
const DIG_AMOUNT_RAND_MAX = 400;
const DIG_QUALITY_RAND_MAX = 3;
const METALLURGY_UNIT = 1000;
const METALLURGY_AMOUNT_RAND_MAX = 100;
const FORGING_UNIT = 1000;
const FORGING_QUALITY_MAX = 100;

let gStatus = {};

function strQuality(quality) {
  const qualityList = [
    'L',
    'M',
    'H'
  ];

  return qualityList[quality];
}

/* INTERFACE */
function message(msg) {
  let messageElement = document.getElementById('message');
  messageElement.innerText += msg + '\n';
}

function clearMessage() {
  let messageElement = document.getElementById('message');
  messageElement.innerText = '';
}

function doDig() {
  clearMessage();
  message('はっくつするムチ！');

  if (gStatus.money < 1000) {
    message('おかねがたりないムチ！');
    return;
  }

  gStatus.money -= 1000;
  message('1,000えんはらったムチ');

  let ore = dig();
  gStatus.ore[ore.quality] += ore.amount;

  updateStatus();

  message(ore.amount.toLocaleString() + 'gのこうせきをてにいれたムチ');
  message('ひんしつは' + ore.quality + 'ムチ');
}

function doLowMetallurgy() {
  doMetallurgy('L');
}

function doMiddleMetallurgy() {
  doMetallurgy('M');
}

function doHighMetallurgy() {
  doMetallurgy('H');
}

function doMetallurgy(quality) {
  clearMessage();
  message('やきんするムチ！');

  if (gStatus.ore[quality] < METALLURGY_UNIT) {
    message('こうせきがたりないムチ！');
    return;
  }

  gStatus.ore[quality] -= METALLURGY_UNIT;

  let metal = metallurgy(quality);
  gStatus.metal += metal.amount;
  updateStatus();

  message('てつを' + metal.amount.toLocaleString() + 'てにいれたムチ');
}

function doForging() {
  clearMessage();
  message('たんぞうするムチ！');

  if (gStatus.metal < FORGING_UNIT) {
    message('てつがたりないムチ');
    return;
  }

  let sword = forging();
  gStatus.metal -= FORGING_UNIT;
  gStatus.money += sword.quality * 50;
  updateStatus();

  message('ひんしつ' + sword.quality + 'のけんができたムチ！');
  message((sword.quality * 50).toLocaleString() + 'えんでうれたムチ！');
}

function tips(message) {
  let tipsElement = document.getElementById('tips');
  tipsElement.innerText = message;
}

function doLabelMoney() {
  tips('【おかね】は鉱山で採掘するために使います。');
}

function doLabelLowOre() {
  tips('【こうせき(L)】は低品質の鉱石です。鉄の抽出量は低いです。');
}

function doLabelMiddleOre() {
  tips('【こうせき(M)】は中品質の鉱石です。鉄の抽出量は普通です。');
}

function doLabelHighOre() {
  tips('【こうせき(H)】は高品質の鉱石です。鉄の抽出量は高いです。');
}

function doLabelMetal() {
  tips('【てつ】は精錬された鉄です。剣を打つために必要です。');
}

function doSave() {
  let saveDialogElement = document.getElementById('save-dialog');
  saveDialogElement.show();
}

function doSaveCancel() {
  let saveDialogElement = document.getElementById('save-dialog');
  saveDialogElement.close();
}

function doLoad() {
  let loadDialogElement = document.getElementById('load-dialog');
  loadDialogElement.show();
}

function doLoadCancel() {
  let loadDialogElement = document.getElementById('load-dialog');
  loadDialogElement.close();
}

/* LOGIC */
function rand(max) {
  return Math.floor(Math.random() * max);
}

function init() {
  initHandler();
  initStatus();
  updateStatus();
}

function initHandler() {
  let digElement = document.getElementById('dig');
  let metallurgyElement = document.getElementById('metallurgy');
  let forgingElement = document.getElementById('forging');
  let metallurgyLowElement = document.getElementById('metallurgy-low');
  let metallurgyMiddleElement = document.getElementById('metallurgy-middle');
  let metallurgyHighElement = document.getElementById('metallurgy-high');
  let loadElement = document.getElementById('load');
  let loadCancelElement = document.getElementById('load-dialog-cancel');
  let saveElement = document.getElementById('save');
  let saveCancelElement = document.getElementById('save-dialog-cancel');
  let labelMoneyElement = document.getElementById('label-money');
  let labelMetalElement = document.getElementById('label-metal');

  digElement.addEventListener('click', doDig);
  forgingElement.addEventListener('click', doForging);
  metallurgyLowElement.addEventListener('click', doLowMetallurgy);
  metallurgyMiddleElement.addEventListener('click', doMiddleMetallurgy);
  metallurgyHighElement.addEventListener('click', doHighMetallurgy);
  loadElement.addEventListener('click', doLoad);
  loadCancelElement.addEventListener('click', doLoadCancel);
  saveElement.addEventListener('click', doSave);
  saveCancelElement.addEventListener('click', doSaveCancel);
  labelMoneyElement.addEventListener('mouseover', doLabelMoney);
  labelMetalElement.addEventListener('mouseover', doLabelMetal);
}

function initStatus() {
  gStatus = {
    money: 10000,
    ore: {
      L: 0,
      M: 0,
      H: 0
    },
    metal: 0
  };
}

function updateStatus() {
  let moneyElement = document.getElementById('money');
  let lowOreElement = document.getElementById('low-ore');
  let middleOreElement = document.getElementById('middle-ore');
  let highOreElement = document.getElementById('high-ore');
  let metalElement = document.getElementById('metal');

  moneyElement.innerText = gStatus.money.toLocaleString();
  lowOreElement.innerText = gStatus.ore['L'].toLocaleString();
  middleOreElement.innerText = gStatus.ore['M'].toLocaleString();
  highOreElement.innerText = gStatus.ore['H'].toLocaleString();
  metalElement.innerText = gStatus.metal.toLocaleString();
}

function dig() {
  let amount = DIG_AMOUNT_MIN + rand(DIG_AMOUNT_RAND_MAX);
  let quality = rand(DIG_QUALITY_RAND_MAX);

  return {
    amount: amount,
    quality: strQuality(quality)
  };
}

function metallurgy(quality) {
  const AMOUNT_MIN = {
    L: 400,
    M: 600,
    H: 800
  };

  let amount = AMOUNT_MIN[quality] + rand(METALLURGY_AMOUNT_RAND_MAX);

  return {
    amount: amount
  };
}

function forging() {
  let quality = rand(FORGING_QUALITY_MAX);

  return {
    quality: quality
  };
}

/* main */
init();
