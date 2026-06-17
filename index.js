let map = L.map('map').setView([41.29649831982977, 69.22855206506377], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

let a = L.icon({
    iconUrl:"https://s0.rbk.ru/v6_top_pics/media/img/5/46/756038770746465.jpg",

    iconSize: [100,100],
    iconAnchor: [20,40]
});
L.marker([41.29588707640488, 69.22879104390015],{
    icon:a,
}).addTo(map);

L.marker([41.222861, 69.215969],{
    icon:a,
}).addTo(map);

L.marker([41.331466, 69.340000],{
    icon:a,
}).addTo(map);

L.marker([41.294325, 69.365669],{
    icon:a,
}).addTo(map);

L.marker([41.333425, 69.249559],{
    icon:a,
}).addTo(map);

L.marker([41.366188, 69.290675],{
    icon:a,
}).addTo(map);