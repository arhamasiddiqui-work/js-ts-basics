//  API (Application Programming Interface) way for different apps or programs to talk to each other and share data or services
// for e.g: fetchAPI used for request-response data and fetch() is used to fetch/catch a data.

/*const URL = "https://dogapi.dog/api/v1/facts";
const factPara = document.querySelector("#fact");
const factbtn = document.querySelector("#btnFact");

const getFacts = async () => {
  console.log("getting data");
  let response = await fetch(URL);
  // input JSON format ->output JS object
console.log(response);
  let data = await response.json();
  factPara.textContent = data?.facts
  console.log(data);
};
factbtn.addEventListener("click", getFacts);*/

/*CURRENCY CONVERTER*/
const countryList = {
  AED: "AE",
  AFN: "AF",
  XCD: "AG",
  ALL: "AL",
  AMD: "AM",
  ANG: "AN",
  AOA: "AO",
  AQD: "AQ",
  ARS: "AR",
  AUD: "AU",
  AZN: "AZ",
  BAM: "BA",
  BBD: "BB",
  BDT: "BD",
  XOF: "BE",
  BGN: "BG",
  BHD: "BH",
  BIF: "BI",
  BMD: "BM",
  BND: "BN",
  BOB: "BO",
  BRL: "BR",
  BSD: "BS",
  NOK: "BV",
  BWP: "BW",
  BYR: "BY",
  BZD: "BZ",
  CAD: "CA",
  CDF: "CD",
  XAF: "CF",
  CHF: "CH",
  CLP: "CL",
  CNY: "CN",
  COP: "CO",
  CRC: "CR",
  CUP: "CU",
  CVE: "CV",
  CYP: "CY",
  CZK: "CZ",
  DJF: "DJ",
  DKK: "DK",
  DOP: "DO",
  DZD: "DZ",
  ECS: "EC",
  EEK: "EE",
  EGP: "EG",
  ETB: "ET",
  EUR: "FR",
  FJD: "FJ",
  FKP: "FK",
  GBP: "GB",
  GEL: "GE",
  GGP: "GG",
  GHS: "GH",
  GIP: "GI",
  GMD: "GM",
  GNF: "GN",
  GTQ: "GT",
  GYD: "GY",
  HKD: "HK",
  HNL: "HN",
  HRK: "HR",
  HTG: "HT",
  HUF: "HU",
  IDR: "ID",
  ILS: "IL",
  INR: "IN",
  IQD: "IQ",
  IRR: "IR",
  ISK: "IS",
  JMD: "JM",
  JOD: "JO",
  JPY: "JP",
  KES: "KE",
  KGS: "KG",
  KHR: "KH",
  KMF: "KM",
  KPW: "KP",
  KRW: "KR",
  KWD: "KW",
  KYD: "KY",
  KZT: "KZ",
  LAK: "LA",
  LBP: "LB",
  LKR: "LK",
  LRD: "LR",
  LSL: "LS",
  LTL: "LT",
  LVL: "LV",
  LYD: "LY",
  MAD: "MA",
  MDL: "MD",
  MGA: "MG",
  MKD: "MK",
  MMK: "MM",
  MNT: "MN",
  MOP: "MO",
  MRO: "MR",
  MTL: "MT",
  MUR: "MU",
  MVR: "MV",
  MWK: "MW",
  MXN: "MX",
  MYR: "MY",
  MZN: "MZ",
  NAD: "NA",
  XPF: "NC",
  NGN: "NG",
  NIO: "NI",
  NPR: "NP",
  NZD: "NZ",
  OMR: "OM",
  PAB: "PA",
  PEN: "PE",
  PGK: "PG",
  PHP: "PH",
  PKR: "PK",
  PLN: "PL",
  PYG: "PY",
  QAR: "QA",
  RON: "RO",
  RSD: "RS",
  RUB: "RU",
  RWF: "RW",
  SAR: "SA",
  SBD: "SB",
  SCR: "SC",
  SDG: "SD",
  SEK: "SE",
  SGD: "SG",
  SKK: "SK",
  SLL: "SL",
  SOS: "SO",
  SRD: "SR",
  STD: "ST",
  SVC: "SV",
  SYP: "SY",
  SZL: "SZ",
  THB: "TH",
  TJS: "TJ",
  TMT: "TM",
  TND: "TN",
  TOP: "TO",
  TRY: "TR",
  TTD: "TT",
  TWD: "TW",
  TZS: "TZ",
  UAH: "UA",
  UGX: "UG",
  USD: "US",
  UYU: "UY",
  UZS: "UZ",
  VEF: "VE",
  VND: "VN",
  VUV: "VU",
  YER: "YE",
  ZAR: "ZA",
  ZMK: "ZM",
  ZWD: "ZW",
};

const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdown = document.querySelectorAll("#dropdown select ");
const btn = document.querySelector("button");
const fromCurr = document.querySelector("#from ");
const toCurr = document.querySelector("#to ");
const msg = document.querySelector("#msg");

for (let select of dropdown) {
  for (let currCode in countryList) {
    let option = document.createElement("option");
    option.textContent = currCode;
    option.value = currCode;
    if (select.name === "from" && currCode === "USD")
      option.selected = "select";
    if (select.name === "to" && currCode === "PKR") option.selected = "select";

    select.append(option);
  }
  select.addEventListener("change", (event) => {
    updFlag(event.target);
  });
}

const updFlag = (select) => {
  let currCode = select.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = select.parentElement.querySelector("img");
  img.src = newSrc;
};

btn.addEventListener("click", async () => {
  let amount = document.querySelector("#amount");
  let amountVal = amount.value;
  if (amountVal === "" || amountVal < 1) {
    amountVal = 1;
    amount.value = "0";
  }

  console.log(fromCurr.value.toLowerCase(), toCurr.value.toLowerCase());

  const fromVal = fromCurr.value.toLowerCase();
  const toVal = toCurr.value.toLowerCase();

  // const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;

  // const URL = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json';
  // from 1 - unit amount
  const URL = `${BASE_URL}/${fromVal}.json`;

  let response = await fetch(URL);
  let data = await response.json();
  console.log(data);

  let fromExcangeList = data[fromVal];
  let toConvertedRate = fromExcangeList[toVal];

  let convertAmount = amountVal * toConvertedRate;
  let CAE = convertAmount?.toFixed(2);

  // msg.textContent = `${amountVal} ${fromCurr.value}=${finalAmount} ${toCurr.value}`;
  msg.textContent = `${amountVal} ${fromVal}=${CAE} ${toVal}`;
});

// forward-logs-shared.ts:95 Download the React DevTools for a better development experience: https://react.dev/link/react-devtools
// forward-logs-shared.ts:95 [HMR] connected
// FetchApiProject.js:225  GET https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/usd/pkr.json 404 (Not Found)
// (anonymous) @ FetchApiProject.js:225
// VM9994:1 Uncaught (in promise) SyntaxError: Unexpected token 'F', "Failed to "... is not valid JSON
