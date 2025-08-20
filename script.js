     /** @type {HTMLLIElement} */
      /** @type {HTMLDivElement} */
      /** @type {HTMLInputElement} */
      /** @type {HTMLButtonElement} */
      /** @type {HTMLUListElement} */
      /** @type {HTMLSpanElement} */

   
      function changeShoe(src){

         document.getElementById("mainShoe").src = src;

      }


      function addToCart(){

        let alertBox = document.getElementById("cartAlert");

        alertBox.classList.add('show');

        setTimeout(() => {

            alertBox.classList.remove("show");
            
        }, 2500);

      }



      function selectColor(element){

        document.querySelectorAll(".color-btn").forEach(btn => btn.classList.remove('active'));

        element.classList.add('active');

      }

