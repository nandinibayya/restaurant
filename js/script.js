document.addEventListener('DOMContentLoaded', function() {
    const menuSections = document.querySelectorAll('section');

    menuSections.forEach(section => {
        const itemList = section.querySelector('ul');

        if (itemList) {
            itemList.addEventListener('click', function(event) {
                const listItem = event.target.closest('li');

                if (listItem) {
                    
                    let nextSibling = listItem.nextElementSibling;
                    if (nextSibling && nextSibling.classList.contains('item-details-view')) {
                        nextSibling.remove();
                    } else {
                        const itemName = listItem.textContent;
                        const itemImageSrc = listItem.dataset.image;
                        const itemDescription = listItem.dataset.description;
                        const itemPrice = listItem.dataset.price;

                        
                        const detailsView = document.createElement('div');
                        detailsView.classList.add('item-details-view');
                        detailsView.innerHTML = `
                            <div style="display: flex; align-items: center; margin-top: 10px; border-top: 1px solid #eee; padding-top: 10px;">
                                <img src="${itemImageSrc}" alt="${itemName}" style="max-width: 100px; height: auto; margin-right: 15px; object-fit: cover;">
                                <div>
                                    <h3>${itemName}</h3>
                                    <p style="margin-bottom: 5px;">${itemDescription}</p>
                                    <p class="item-price">${itemPrice}</p>
                                </div>
                            </div>
                        `;

                       
                        listItem.insertAdjacentElement('afterend', detailsView);
                    }
                }
            });
        }
    });
});
