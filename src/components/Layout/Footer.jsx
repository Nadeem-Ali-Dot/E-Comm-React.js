// src/components/Footer.jsx
export default function Footer() {

  const footerData = [
  {
    title: "Company",
    links: [
      "About Us",
      "Delivery Information",
      "Privacy Policy",
      "Terms & Conditions",
      "Contact Us",
      "Support Center",
      "Careers",
    ],
  },
  {
    title: "Account",
    links: [
      "Sign In",
      "View Cart",
      "My Wishlist",
      "Track My Order",
      "Help Ticket",
      "Shipping Details",
      "Compare products",
    ],
  },
  {
    title: "Corporate",
    links: [
      "Become a Vendor",
      "Affiliate Program",
      "Farm Business",
      "Farm Careers",
      "Our Suppliers",
      "Accessibility",
      "Promotions",
    ],
  },
  {
    title: "Popular",
    links: [
      "Milk & Flavoured Milk",
      "Butter and Margarine",
      "Eggs Substitutes",
      "Marmalades",
      "Sour Cream and Dips",
      "Tea & Kombucha",
      "Cheese",
    ],
  },
];


  return (
    <footer >
    <section className="md:flex justify-between mx-3">
      <div>
  <figure>
        <img src="/logo/logo.svg" alt="" srcset="" />
      </figure>
      <p>Awesome grocery store website template</p>
      <p>Address: 5171 W Campbell Ave undefined Kent, <br /> Utah 53127 United States</p>
      <p>Call Us:(+91) - 540-025-124553</p>
      <p>Email:sale@Nest.com</p>
      <p></p>
      </div>
      {footerData.map(e=>(
     <div className="md:mt-0 mt-3">
        <h3 className="text-2xl font-semibold">{e.title}</h3>
        <ul>
          {e.links.map(li=>(
 <li><a className="hover:text-green-500" href="#">{li}</a></li>
          ))}
        </ul>
       
      </div>
      ))}
    
      
   
    
    </section>
    </footer>
  );
}
