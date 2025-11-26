import RndBeds from '../Images/RndBeds.png';
import RndCoffee from '../Images/RndCoffee.png';
import RndPS5 from '../Images/RndPS5.png';
import RndAlexa from '../Images/RndAlexa.png';

export function RandomOffersData(){
    return(
        [
    {
        "thumbnail": RndBeds,
        "title": "Save on selected Silentnight beds and mattresses",
        "description": "Use codes SILENT20 or SILENT30"
    },
    {
        "thumbnail": RndCoffee,
        "title": "Philips coffee machines from £249",
        "description": "Enjoy Barista level coffee at home."
    },
    {
        "thumbnail": RndPS5,
        "title": "Save on selected PlayStation 5 consoles",
        "description": "Whilst stocks last."
    },
    {
        "thumbnail": RndAlexa,
        "title": "Amazon Alexa devices from £22.49",
        "description": "Explore the Amazon Echo range."
    }
]
    )
}
