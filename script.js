// // AJAX - Asynchronous JavaScript and XML
"use strict";

const currency_ExchangeSelected = document.querySelectorAll(".currencyExchange__selected-item");
const currency_ExchangeSelectItems = document.querySelectorAll(".currencyExchange__select_items");
const currency_ExchangeSelectItem = document.querySelectorAll(".currencyExchange__select__item");
const exchange = document.querySelector("[data-exchange]");
const exchangeTo = document.querySelector("[data-exchangeto]");

const exchangeItem = document.querySelectorAll("[data-exchange-item]");
const exchangeToItem = document.querySelectorAll("[data-exchangeTo-Item]");

function show(i){
    currency_ExchangeSelectItems[i].classList.remove("select__items-close");
    currency_ExchangeSelectItems[i].classList.add("select__items-open")
};

function hide(i){
    currency_ExchangeSelectItems[i].classList.add("select__items-close");
    currency_ExchangeSelectItems[i].classList.remove("select__items-open")
};

currency_ExchangeSelected.forEach((selectedItem, i) =>{
    
    selectedItem.addEventListener("click", (selectedEvent) =>{
        if(selectedEvent.target === currency_ExchangeSelected[i]){
            if(currency_ExchangeSelectItems[i].matches(".select__items-close")){
                show(i);
            } else if(currency_ExchangeSelectItems[i].matches(".select__items-open")){
                hide(i);
            }
        }
        
       exchangeItem.forEach((item, index) =>{
        item.addEventListener("click", (e) =>{
            if(e.target === exchangeItem[index]){
                exchange.textContent = e.target.textContent;
                for(let i = 0; i < exchangeItem.length; i++ ){
                    exchangeItem[i].classList.remove("active__item")
                }
                e.target.classList.add("active__item")
                hide(i);
            }
        })
       });
       exchangeToItem.forEach((item, index) =>{
        item.addEventListener("click", (e) =>{
            if(e.target === exchangeToItem[index]){
                exchangeTo.textContent = e.target.textContent;
                for(let i = 0; i < exchangeToItem.length; i++ ){
                    exchangeToItem[i].classList.remove("active__item")
                }
                e.target.classList.add("active__item")
                hide(i);
            }
        })
       })
    })
});

const exchangeInput = document.getElementById("exchangeInput");
const exchangeToInput = document.getElementById("exchangeToInput");

exchangeInput.addEventListener("input", () => {
    const request = new XMLHttpRequest();
    console.log(request);
    request.open("GET", "rate.json");
    request.setRequestHeader("Content-type", "aplication/json");
    request.send();

    request.addEventListener("load", () =>{
        if(request.readyState === 4 && request.status === 200) {
            const data = JSON.parse(request.response);

         exchangeTo.textContent == "USD" ? exchangeToInput.value = (exchangeInput.value/data.usd).toFixed(2): "";
         exchangeTo.textContent == "EUR" ? exchangeToInput.value = (exchangeInput.value/data.eur).toFixed(2): "";
         exchangeTo.textContent == "RUB" ? exchangeToInput.value = (exchangeInput.value/data.rub).toFixed(2): "";

       exchangeToItem.forEach((item) =>{
        item.addEventListener("click", (e) =>{

            switch(e.target.textContent){
                case "USD":  exchangeToInput.value = (exchangeInput.value/data.usd).toFixed(2);break;
                case "EUR": exchangeToInput.value = (exchangeInput.value/data.eur).toFixed(2); break;
                case "RUB": exchangeToInput.value = (exchangeInput.value/data.rub).toFixed(2); break;
            }
        });
       });   
        }
    });
});