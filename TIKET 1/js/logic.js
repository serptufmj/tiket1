function calculateShippingCost() {
    let totalOrder = Number(document.getElementById("totalOrder").value);
    let isPremium = document.getElementById("isPremium").value === "true";

    if (isPremium || totalOrder > 20) {
        document.getElementById("shippingCost").textContent = "The shipping cost is FREE";
    } else {
        document.getElementById("shippingCost").textContent = "The shipping cost is $2 dollars";
    }
}