//$(document).ready(function () { //click

//    //Aqui mando a llamar a mi funcion
//    GetCocteles();

//});

function GetCocteles() {

    const bebida = $("#bebida").val();

    $.ajax({
        type: 'GET',
        url: 'https://www.thecocktaildb.com/api/json/v1/1/search.php?s=' + bebida,
        dataType: 'json',
        success: function (data) { //200 OK
            console.log('Entro al success');
            console.log(data);

            const drinksArray = data.drinks;

            // Limpia el contenedor
            const container = document.getElementById("cards-container");
            container.innerHTML = '';

            console.log('Array de bebidas:', drinksArray);

            //Valido, si no hay bebidas
            if (!drinksArray || drinksArray.length === 0) {
                console.log('No se encontraron resultados para la bebida:', bebida);
                alert("No hubo resultados para la bebida");
                return;
            }
            //drinksArray -> Es mi arreglo de bebidas y drink es mi objeto
            $.each(drinksArray, function (i, drink) {

                // Asigno propiedades
                const idDrink = drink.idDrink;
                const strDrink = drink.strDrink;
                const strCategory = drink.strCategory;
                const strAlcoholic = drink.strAlcoholic;
                const strDrinkThumb = drink.strDrinkThumb;

                const content = `
                <div class="card m-2" style="width: 18rem;">
                    <div class="card-header" id="heading-${i}">
                        <h5 class="mb-0">
                        <h5 class="card-title text-center">${strDrink}</h5>  
                    </div>
                    <div>
                        <div class="card-body text-center">
                            <p>ID: ${idDrink}</p>
                            <p>Bebida: ${strDrink}</p>
                            <p>Categoría: ${strCategory}</p>
                            <p>Tipo: ${strAlcoholic}</p>
                            <p><img src="${strDrinkThumb}" alt="${strDrink}" style="width: 150px; height: auto;"></img> </p>
                            <button class="btn btn-primary" href="">Ingredientes</button>
                        </div>
                    </div>
                </div>
                `;

                // Usar insertAdjacentHTML es más eficiente que innerHTML +=
                container.insertAdjacentHTML('beforeend', content);
            });
        },
        error: function (result) {
            alert('Error en la consulta.' + result.ErrorMessage);
            console.error('Error AJAX:', result);
        }
    });
}; //Get
function GetIngredientes() {

    const bebida = $("#bebida").val();

    $.ajax({
        type: 'GET',
        url: 'https://www.thecocktaildb.com/api/json/v1/1/search.php?i=' + bebida,
        //contentType: 'application/json;',
        dataType: 'json',
        success: function (drinks) { //200 OK 
            console.log('Entro al success');
            $('#tablaProducts tbody').empty();
            console.log(drinks);
            console.log('objects' + drinks[0]);
            $.each(drinks, function (i, products) {

                var Filasdinamicas =
                    "<tr>" +
                    "<td id='productID' class='text-center'>" + products[0].idDrink + "</td>" +
                    "<td class='text-center'>" + products[0].strDrink + "</td>" +
                    "<td class='text-center'>" + products[0].strCategory + "</td>" +
                    "<td class='text-center'>" + products[0].strAlcoholic + "</td>" +
                    "<td>" + "<img src='" + products[0].strDrinkThumb + "'>" + "</img>" + "</td>" +
                    "</tr>";

                console.log(Filasdinamicas);
                $("#tablaProducts tbody").append(Filasdinamicas);
            });
        },
        error: function (result) {
            alert('Error en la consulta.' + result.ErrorMessage);
        }
    });
}; //Get