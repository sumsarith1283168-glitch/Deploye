let url = "https://fakestoreapi.com/products";
let demo = document.getElementById("demo");

fetch(url)
  .then(response => response.json())
  .then(data => {
    data.forEach(item => {
      demo.innerHTML += `
        <div class="col-md-4 mb-4">
          <div class="card h-100 shadow-sm border-0 rounded-4">

            <img src="${item.image}" class="card-img-top p-3" style="height:200px; object-fit:cover;">

            <div class="card-body text-center">
              <h5 class="card-title">${item.title}</h5>
              <p class="text-muted mb-1">ID: ${item.id}</p>
              <p class="fw-bold text-success">$${item.price}</p>
            </div>

            <div class="card-footer bg-white border-0 text-center pb-3">
              <button class="btn btn-sm btn-primary">Edit</button>
              <button class="btn btn-sm btn-danger">Delete</button>
            </div>

          </div>
        </div>
      `;
    });
  })
  .catch(error => console.log("Error:", error));