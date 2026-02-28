export function addCard(obj, target) {
  target.innerHTML += `
    <div
            class="flex flex-col gap-4 items-start border-4 border-b-0 border-emerald-800 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-800  rounded-b-[40px]"
          >
            <div class="py-3 px-4 flex flex-col flex-1 ">
              <div class="mb-5">
                <img class="w-full h-full" src=${obj.img} alt="" />
              </div>
              <div class="flex flex-col gap-3 h-fit flex-1">
                <div class="h-[160px] gap-2 flex flex-col justify-start">
                <h2 class="text-3xl font-semibold flex-1 max-h-1/2 min-h-fit overflow-y-scroll no-scrollbar grow-0 ">${obj.heading}</h2>

                <p class="max-inline-[50ch] mb-1 max-h-1/2 min-h-fit overflow-y-scroll no-scrollbar flex-1 grow-0">
                  ${obj.description}
                </p>
                
                </div>
                <div class="text-3xl font-semibold flex-1">${obj.price}</div>
              </div>
            </div>
            <button
              class="  px-3 py-3 text-xl bg-emerald-800 w-full text-white font-semibold rounded-b-4xl hover:bg-emerald-300"
              onclick = "AddAddToCart(${obj.id})"
            >
              Add to Cart
            </button>
          </div>`;
}

export async function fetchAndAddProducts(
  url,
  container,
  filterId = 0,
  searchKeywords = "",
) {
  try {
    let response = await fetch(url);
    let data = await response.json();
    container.innerHTML = ``;
    if (!filterId && !searchKeywords) {
      data.forEach((element) => {
        addCard(element, container);
      });
    } else if (filterId > 0) {
      let filteredData = data.filter(
        (element) => element.categoryId == filterId,
      );
      filteredData.forEach((element) => addCard(element, container));
    } else if (searchKeywords) {
      let filteredData = data.filter((element) =>
        element.heading.toLowerCase().includes(searchKeywords.toLowerCase()),
      );
      console.log(filteredData);

      filteredData.forEach((element) => addCard(element, container));
    }
  } catch {
    container.innerHTML = `<span class= "italic text-red-800">Error Fetching products</span>`;
  }
}
