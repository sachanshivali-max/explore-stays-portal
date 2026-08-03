maplibregl.accessToken = mapToken;

        const map = new maplibregl.Map({
            container: 'map', //container ID
            // MapTiler ka style URL aur apni API key yahan dalein
            style: `https://api.maptiler.com/maps/streets-v2/style.json?key=${mapToken}`,
            center: listing.geometry.coordinates, // New Delhi coordinates starting position [lng,lat]
            zoom: 9,
        });
        

        const marker = new maplibregl.Marker({color: "red"})
        .setLngLat(listing.geometry.coordinates) //Listing.geometry.coordinates
        .setPopup(new maplibregl.Popup({offset: 25})
        .setHTML(
            `<h4>${listing.title}</h4><p>Exact Location will be provided after booking</p>`
        ))
        .addTo(map);

