class MyVariantPicker extends HTMLElement {
  constructor() {
    super();
  }

  get sectionId() {
    return this.dataset.sectionId;
  }

get productUrl() {
  return this.dataset.productUrl;
}

  connectedCallback() {
    this.variantInputs = this.querySelectorAll("input[type='radio'], select");


    this.handlechange = this.handlechange.bind(this);

    this.variantInputs.forEach((input) => {
      input.addEventListener("change", this.handlechange);
    });
  }

  disconnectedCallback() {
    this.variantInputs.forEach((input) => {
      input.removeEventListener("change", this.handlechange);
    });
  }




  handlechange(event) {
 const select = event.currentTarget

    const url = `${this.productUrl}?variant=${select.value}&section_id=${this.sectionId}`;

    fetch(url)
      .then((res) => res.text())
      .then((html) => {
        const tempDiv = document.createElement("div");
        tempDiv.innerHTML = html;

        const currentProduct = this.closest(".custom-product");
        const newProduct = tempDiv.querySelector(".custom-product");

        if (currentProduct && newProduct) {
          currentProduct.innerHTML = newProduct.innerHTML;
        }

        const newUrl = new URL(url, window.location.origin);
        newUrl.searchParams.delete("section_id");
        window.history.pushState({}, "", newUrl.toString());
      });
  }
}

customElements.define("myvariant-picker", MyVariantPicker);