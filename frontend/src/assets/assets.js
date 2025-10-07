import logo from './logo.png'
import hero_img from './hero_img.png'
import cart_icon from './cart_icon.png'
import bin_icon from './bin_icon.png'
import dropdown_icon from './dropdown_icon.png'
import exchange_icon from './exchange_icon.png'
import profile_icon from './profile_icon.png'
import quality_icon from './quality_icon.png'
import search_icon from './search_icon.png'
import star_dull_icon from './star_dull_icon.png'
import star_icon from './star_icon.png'
import support_img from './support_img.png'
import menu_icon from './menu_icon.png'
import about_img from './about_img.png'
import contact_img from './contact_img.png'
import razorpay_logo from './razorpay_logo.png'
import stripe_logo from './stripe_logo.png'
import cross_icon from './cross_icon.png'

export const assets = {
    logo,
    hero_img,
    cart_icon,
    dropdown_icon,
    exchange_icon,
    profile_icon,
    quality_icon,
    search_icon,
    star_dull_icon,
    star_icon,
    bin_icon,
    support_img,
    menu_icon,
    about_img,
    contact_img,
    razorpay_logo,
    stripe_logo,
    cross_icon
}

export const products = [
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077375"
        },
        "name": "Paracetamol",
        "description": "Used for fever, headache, mild pain relief.",
        "price": 70,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467483/al_img1_1_iszpdn.webp"
        ],
        "category": "Allo",
        "uses": "Fever, Headache, Mild Pain Relief",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077376"
        },
        "name": "Ibuprofen",
        "description": "Used for pain relief, inflammation, fever.",
        "price": 64,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467482/al_img2_1_yccqy5.webp"
        ],
        "category": "Allo",
        "uses": "Pain relief, Inflammation, Fever",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077377"
        },
        "name": "Amoxicillin",
        "description": "Used for bacterial infections.",
        "price": 119,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467488/al_img3_1_llaky0.jpg"
        ],
        "category": "Allo",
        "uses": "Bacterial infections",
        "type": "capsule",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077378"
        },
        "name": "Azithromycin",
        "description": "Used for respiratory and other infections.",
        "price": 99,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467482/al_img4_1_rosvvj.jpg"
        ],
        "category": "Allo",
        "uses": "Respiratory and other infections",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077379"
        },
        "name": "Cetirizine",
        "description": "Used for allergy relief.",
        "price": 98,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467484/al_img5_1_jvvyze.jpg"
        ],
        "category": "Allo",
        "uses": "Allergy relief",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07737a"
        },
        "name": "Montelukast",
        "description": "Used for asthma, allergies.",
        "price": 83,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467482/al_img6_1_j3awl5.webp"
        ],
        "category": "Allo",
        "uses": "Asthma, Allergies",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07737b"
        },
        "name": "Ranitidine",
        "description": "Used for acidity, ulcers.",
        "price": 96,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467485/al_img7_1_pyjmag.jpg"
        ],
        "category": "Allo",
        "uses": "Acidity, Ulcers",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07737c"
        },
        "name": "Pantoprazole",
        "description": "Used for gerd, acidity.",
        "price": 61,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467485/al_img8_1_tzh8l0.png"
        ],
        "category": "Allo",
        "uses": "GERD, Acidity",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07737d"
        },
        "name": "Metformin",
        "description": "Used for type 2 diabetes.",
        "price": 204,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467484/al_img9_1_sfzhr3.webp"
        ],
        "category": "Allo",
        "uses": "Type 2 Diabetes",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07737e"
        },
        "name": "Atorvastatin",
        "description": "Used for high cholesterol.",
        "price": 43,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467487/al_img10_1_ursvmu.png"
        ],
        "category": "Allo",
        "uses": "High Cholesterol",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07737f"
        },
        "name": "Amlodipine",
        "description": "Used for high blood pressure.",
        "price": 110,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467488/al_img11_1_ogh71s.jpg"
        ],
        "category": "Allo",
        "uses": "High Blood Pressure",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077380"
        },
        "name": "Losartan",
        "description": "Used for hypertension.",
        "price": 135,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467493/al_img12_1_ckxctj.png"
        ],
        "category": "Allo",
        "uses": "Hypertension",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077381"
        },
        "name": "Diclofenac",
        "description": "Used for pain relief, arthritis.",
        "price": 41,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467487/al_img13_1_ozbsvx.webp"
        ],
        "category": "Allo",
        "uses": "Pain relief, Arthritis",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077382"
        },
        "name": "Dolo 650",
        "description": "Used for fever, pain relief.",
        "price": 92,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467488/al_img14_1_bmolni.webp"
        ],
        "category": "Allo",
        "uses": "Fever, Pain relief",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077383"
        },
        "name": "Ciprofloxacin",
        "description": "Used for antibiotic.",
        "price": 38,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467488/al_img15_1_cpbfqm.webp"
        ],
        "category": "Allo",
        "uses": "Antibiotic",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077384"
        },
        "name": "Domperidone",
        "description": "Used for nausea, vomiting.",
        "price": 122,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467488/al_img16_is3lbz.webp"
        ],
        "category": "Allo",
        "uses": "Nausea, Vomiting",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077385"
        },
        "name": "Ondansetron",
        "description": "Used for nausea, vomiting.",
        "price": 232,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467492/al_img17_mhb2jm.jpg"
        ],
        "category": "Allo",
        "uses": "Nausea, Vomiting",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077386"
        },
        "name": "Clopidogrel",
        "description": "Used for blood thinner.",
        "price": 208,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467493/al_img18_bb78se.png"
        ],
        "category": "Allo",
        "uses": "Blood thinner",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077387"
        },
        "name": "Levocetirizine",
        "description": "Used for allergies.",
        "price": 177,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467493/al_img19_o4izlm.jpg"
        ],
        "category": "Allo",
        "uses": "Allergies",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077388"
        },
        "name": "Salbutamol",
        "description": "Used for asthma, wheezing.",
        "price": 228,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753467491/al_img20_ipagsa.webp"
        ],
        "category": "Allo",
        "uses": "Asthma, Wheezing",
        "type": "inhaler",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077389"
        },
        "name": "Chyawanprash",
        "description": "Used for immunity booster.",
        "price": 216,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470339/ay_img1_hxqjmy.jpg"
        ],
        "category": "Ayur",
        "uses": "Immunity booster",
        "type": "paste",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07738a"
        },
        "name": "Ashwagandha Churna",
        "description": "Used for stress, energy.",
        "price": 181,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470342/ay_img2_kiptvq.png"
        ],
        "category": "Ayur",
        "uses": "Stress, Energy",
        "type": "powder",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07738b"
        },
        "name": "Triphala",
        "description": "Used for digestion, constipation.",
        "price": 44,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470340/ay_img3_wh90lp.jpg"
        ],
        "category": "Ayur",
        "uses": "Digestion, Constipation",
        "type": "powder",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07738c"
        },
        "name": "Brahmi Vati",
        "description": "Used for memory, anxiety.",
        "price": 215,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470340/ay_img4_ug2m02.png"
        ],
        "category": "Ayur",
        "uses": "Memory, Anxiety",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07738d"
        },
        "name": "Giloy",
        "description": "Used for fever, immunity.",
        "price": 229,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470340/ay_img5_do8xls.webp"
        ],
        "category": "Ayur",
        "uses": "Fever, Immunity",
        "type": "juice",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07738e"
        },
        "name": "Shatavari",
        "description": "Used for women’s health.",
        "price": 145,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470340/ay_img6_iktgep.webp"
        ],
        "category": "Ayur",
        "uses": "Women’s Health",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07738f"
        },
        "name": "Gokshura",
        "description": "Used for kidney health.",
        "price": 153,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470341/ay_img7_gqgipf.jpg"
        ],
        "category": "Ayur",
        "uses": "Kidney Health",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077390"
        },
        "name": "Arjuna Chaal",
        "description": "Used for heart health.",
        "price": 92,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470340/ay_img8_pprgdd.webp"
        ],
        "category": "Ayur",
        "uses": "Heart Health",
        "type": "powder",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077391"
        },
        "name": "Trikatu",
        "description": "Used for digestion, metabolism.",
        "price": 92,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470341/ay_img9_oftgti.jpg"
        ],
        "category": "Ayur",
        "uses": "Digestion, Metabolism",
        "type": "powder",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077392"
        },
        "name": "Dashmoolarishta",
        "description": "Used for postnatal recovery.",
        "price": 158,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470341/ay_img10_irwdnu.jpg"
        ],
        "category": "Ayur",
        "uses": "Postnatal recovery",
        "type": "syrup",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077393"
        },
        "name": "Amalaki Rasayan",
        "description": "Used for antioxidant, immunity.",
        "price": 248,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470341/ay_img11_x1gnhd.jpg"
        ],
        "category": "Ayur",
        "uses": "Antioxidant, Immunity",
        "type": "powder",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077394"
        },
        "name": "Punarnava Mandoor",
        "description": "Used for kidney and liver detox.",
        "price": 193,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470341/ay_img12_vjuaai.webp"
        ],
        "category": "Ayur",
        "uses": "Kidney and Liver Detox",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077395"
        },
        "name": "Kutki Churna",
        "description": "Used for liver health.",
        "price": 82,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470341/ay_img13_tu2oq6.jpg"
        ],
        "category": "Ayur",
        "uses": "Liver Health",
        "type": "powder",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077396"
        },
        "name": "Kanchanar Guggulu",
        "description": "Used for thyroid disorders.",
        "price": 77,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470341/ay_img14_vf9mhd.webp"
        ],
        "category": "Ayur",
        "uses": "Thyroid Disorders",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077397"
        },
        "name": "Mahasudarshan Kadha",
        "description": "Used for fever, flu.",
        "price": 217,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470342/ay_img15_ilrsgy.webp"
        ],
        "category": "Ayur",
        "uses": "Fever, Flu",
        "type": "syrup",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077398"
        },
        "name": "Swarna Bhasma",
        "description": "Used for immunity.",
        "price": 245,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470342/ay_img16_zcoeqh.webp"
        ],
        "category": "Ayur",
        "uses": "Immunity",
        "type": "bhasma",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb077399"
        },
        "name": "Neem Capsules",
        "description": "Used for skin issues.",
        "price": 79,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470343/ay_img17_ahvi9y.jpg"
        ],
        "category": "Ayur",
        "uses": "Skin issues",
        "type": "capsule",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07739a"
        },
        "name": "Aloe Vera Juice",
        "description": "Used for skin, digestion.",
        "price": 221,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470342/ay_img18_xkkrjl.webp"
        ],
        "category": "Ayur",
        "uses": "Skin, Digestion",
        "type": "juice",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07739b"
        },
        "name": "Medohar Vati",
        "description": "Used for weight loss.",
        "price": 145,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470342/ay_img19_n4x3px.webp"
        ],
        "category": "Ayur",
        "uses": "Weight Loss",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07739c"
        },
        "name": "Liv 52",
        "description": "Used for liver care.",
        "price": 172,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753470343/ay_img20_ba83yu.avif"
        ],
        "category": "Ayur",
        "uses": "Liver Care",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07739d"
        },
        "name": "Arnica Montana",
        "description": "Used for pain, injury.",
        "price": 34,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471272/hm_img1_wdfusy.jpg"
        ],
        "category": "Home",
        "uses": "Pain, Injury",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07739e"
        },
        "name": "Belladonna",
        "description": "Used for fever, inflammation.",
        "price": 143,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471271/hm_img2_uquau6.jpg"
        ],
        "category": "Home",
        "uses": "Fever, Inflammation",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb07739f"
        },
        "name": "Bryonia Alba",
        "description": "Used for dry cough, body ache.",
        "price": 37,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471273/hm_img3_smvszu.jpg"
        ],
        "category": "Home",
        "uses": "Dry Cough, Body Ache",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773a0"
        },
        "name": "Nux Vomica",
        "description": "Used for indigestion, nausea.",
        "price": 236,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471272/hm_img4_o8efbz.avif"
        ],
        "category": "Home",
        "uses": "Indigestion, Nausea",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773a1"
        },
        "name": "Rhus Toxicodendron",
        "description": "Used for joint pain.",
        "price": 110,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471273/hm_img5_lik14a.webp"
        ],
        "category": "Home",
        "uses": "Joint Pain",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773a2"
        },
        "name": "Aconitum Napellus",
        "description": "Used for cold, fever.",
        "price": 241,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471273/hm_img6_t36e6v.avif"
        ],
        "category": "Home",
        "uses": "Cold, Fever",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773a3"
        },
        "name": "Gelsemium",
        "description": "Used for flu, weakness.",
        "price": 171,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471273/hm_img7_cfnid1.jpg"
        ],
        "category": "Home",
        "uses": "Flu, Weakness",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773a4"
        },
        "name": "Pulsatilla",
        "description": "Used for hormonal imbalance.",
        "price": 221,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471273/hm_img8_icudxl.jpg"
        ],
        "category": "Home",
        "uses": "Hormonal imbalance",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773a5"
        },
        "name": "Sulphur",
        "description": "Used for skin rashes.",
        "price": 184,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471274/hm_img9_m0p5hs.avif"
        ],
        "category": "Home",
        "uses": "Skin Rashes",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773a6"
        },
        "name": "Calcarea Carb",
        "description": "Used for bone issues.",
        "price": 91,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471274/hm_img10_blaodd.jpg"
        ],
        "category": "Home",
        "uses": "Bone issues",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773a7"
        },
        "name": "Sepia",
        "description": "Used for hormonal imbalance.",
        "price": 146,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471274/hm_img11_cpznqm.jpg"
        ],
        "category": "Home",
        "uses": "Hormonal imbalance",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773a8"
        },
        "name": "Lycopodium",
        "description": "Used for digestive issues.",
        "price": 87,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471281/hm_img12_txpp53.webp"
        ],
        "category": "Home",
        "uses": "Digestive issues",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773a9"
        },
        "name": "Hepar Sulph",
        "description": "Used for abscess, infections.",
        "price": 142,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471283/hm_img13_p9djp3.png"
        ],
        "category": "Home",
        "uses": "Abscess, Infections",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773aa"
        },
        "name": "Ignatia Amara",
        "description": "Used for grief, stress.",
        "price": 87,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471283/hm_img14_piphok.jpg"
        ],
        "category": "Home",
        "uses": "Grief, Stress",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773ab"
        },
        "name": "Antimonium Tart",
        "description": "Used for cough with phlegm.",
        "price": 178,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471290/hm_img15_o69pxk.bmp"
        ],
        "category": "Home",
        "uses": "Cough with phlegm",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773ac"
        },
        "name": "Kali Bichromicum",
        "description": "Used for sinusitis.",
        "price": 67,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471283/hm_img16_cc99um.jpg"
        ],
        "category": "Home",
        "uses": "Sinusitis",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773ad"
        },
        "name": "Silicea",
        "description": "Used for boils, skin issues.",
        "price": 208,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471284/hm_img17_iv4sll.webp"
        ],
        "category": "Home",
        "uses": "Boils, Skin issues",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773ae"
        },
        "name": "Natrum Muriaticum",
        "description": "Used for cold, constipation.",
        "price": 106,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471284/hm_img18_fgsptj.webp"
        ],
        "category": "Home",
        "uses": "Cold, Constipation",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773af"
        },
        "name": "Phosphorus",
        "description": "Used for bleeding disorders.",
        "price": 246,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471286/hm_img19_ojpoiq.jpg"
        ],
        "category": "Home",
        "uses": "Bleeding disorders",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    },
    {
        "_id": {
            "$oid": "6883c662cf2bfd5edb0773b0"
        },
        "name": "Carbo Vegetabilis",
        "description": "Used for gas, indigestion.",
        "price": 195,
        "image": [
            "https://res.cloudinary.com/dmexoagab/image/upload/v1753471287/hm_img20_hbhxrc.webp"
        ],
        "category": "Home",
        "uses": "Gas, Indigestion",
        "type": "tablet",
        "bestseller": true,
        "date": {
            "$numberLong": "1753401600000"
        }
    }
]