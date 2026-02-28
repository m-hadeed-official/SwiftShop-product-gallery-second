export function addCartCard(obj, target) {
  target.innerHTML += `<div
            class="card flex gap-2 bg-amber-400 px-3 py-2 rounded-xl max-h-[130px]"
          >
            <div
              id="img-container "
              class="flex-1 min-w-[80px] rounded-xl overflow-hidden"
            >
              <img class="w-full h-full" src=${obj.img} alt="" />
            </div>
            <div
              id="content-container "
              class="flex flex-col gap-2 py-2 flex-2"
            >
              <h3
                class="font-bold text-xl md:text-2xl flex-2 overflow-y-scroll no-scrollbar"
              >
                ${obj.heading}
              </h3>

              <span class="font-semibold text-xl flex-1">${obj.price}</span>
            </div>
            <div
              id="qnty-del-container "
              class="flex-1 flex flex-col gap-2 items-center justify-center"
            >
              <div id="qnty" class="flex gap-1">
                <button
                  class="w-5 text-center text-md bg-emerald-200 font-bold"
                >
                  -
                </button>
                <div class="w-7 text-center text-md">${obj.quantity}</div>
                <button
                  class="w-5 text-center text-md bg-emerald-200 font-bold"
                >
                  +
                </button>
              </div>
              <div
                id="del"
                class="md:text-2xl md:mt-3 text-red-800 hover:text-red-600"
              >
                <i class="fa-solid fa-trash"></i>
              </div>
            </div>
          </div>`;
}

export function addCartProducts(arr, target) {
  target.innerHTML = ``;
  if (arr.length) {
    arr.forEach((element) => {
      addCartCard(element, target);
    });
  } else {
    target.innerHTML = `<h3 class="italic text-red-500 text-xl" >Cart Empty...</h3>`;
  }
}
