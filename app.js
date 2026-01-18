let post = document.getElementById('position')
let club = document.getElementById('club')
let rate = document.getElementById('rate')
let country = document.getElementById('country')
let Pname = document.getElementById('name')
let face = document.getElementById('face')
let positionArray = ['GK','LB','RB','CB','CDM','CM','CAM','RW','LW','ST']
let pace = document.getElementById('pace')
let sho = document.getElementById('sho')
let pass = document.getElementById('pas')
let dri = document.getElementById('dri')
let def = document.getElementById('def')
let phy = document.getElementById('phy')
let players = [
    'Messi',
    'Ronaldo',
    'Mbappé',
    'Neymar',
    'Haaland',
    'Bellingham',
    'De Bruyne',
    'Vinícius Jr',
    'Salah',
    'Lewandowski',
    'Son',
    'Kane',
    'Pedri',
    'Abdullah Iqbal',
    'Chettri',
    'Pele'
]
let playerFaces = [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Lionel_Messi_20180626_%28cropped%29.jpg/120px-Lionel_Messi_20180626_%28cropped%29.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Cristiano_Ronaldo_2018.jpg/120px-Cristiano_Ronaldo_2018.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Picture_with_Mbapp%C3%A9_%28cropped%29.jpg/250px-Picture_with_Mbapp%C3%A9_%28cropped%29.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Neymar_Jr._with_Al_Hilal%2C_3_October_2023_-_03_%28cropped%29.jpg/250px-Neymar_Jr._with_Al_Hilal%2C_3_October_2023_-_03_%28cropped%29.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Erling_Haaland_June_2025.jpg/250px-Erling_Haaland_June_2025.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Jude_Bellingham_-_240422_190551-2_%28cropped%29.jpg/250px-25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Jude_Bellingham_-_240422_190551-2_%28cropped%29.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Kevin_De_Bruyne-December_2021.png/250px-Kevin_De_Bruyne-December_2021.png',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Vinicius_Jr_2021.jpg/250px-Vinicius_Jr_2021.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Mohamed_Salah_2018.jpg/250px-Mohamed_Salah_2018.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/2019147183134_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0228_-_B70I8527_%28cropped%29.jpg/500px-2019147183134_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0228_-_B70I8527_%28cropped%29.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/BFA_2023_-2_Heung-Min_Son_%28cropped%29.jpg/250px-BFA_2023_-2_Heung-Min_Son_%28cropped%29.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Harry_Kane_on_October_10%2C_2023.jpg/250px-Harry_Kane_on_October_10%2C_2023.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Pedri.jpg/250px-Pedri.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2wEF16RXXvVwJnC6sm3TGR0mQG5rY77Z4PUkKSE66qt79g3-piMPtu0hVQ3WXDRHDKb8Lo9PvN4Riks1B4KRWFBEJvOi5pfNzCl8OEr58TQ&s=10',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/The_President%2C_Shri_Ram_Nath_Kovind_presenting_the_Major_Dhyan_Chand_Khel_Ratna_Award%2C_2021_to_Shri_Sunil_Chhetri_for_Football%2C_at_Rashtrapati_Bhavan%2C_in_New_Delhi_on_13_November_2021_%28cropped%29.jpg/250px-thumbnail.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Pele_con_brasil_%28cropped%29.jpg/250px-Pele_con_brasil_%28cropped%29.jpg'
]
let countries = [
        'https://flagcdn.com/w80/pt.png' ,
        'https://flagcdn.com/w80/ar.png' ,
        'https://flagcdn.com/w80/br.png' ,
        'https://flagcdn.com/w80/fr.png' ,
        'https://flagcdn.com/w80/de.png' ,
        'https://flagcdn.com/w80/es.png' ,
        'https://flagcdn.com/w80/gb-eng.png' ,
        'https://flagcdn.com/w80/it.png' ,
        'https://flagcdn.com/w80/nl.png' ,
        'https://flagcdn.com/w80/pk.png' ,
        'https://flagcdn.com/w80/in.png' ,
        'https://flagcdn.com/w80/sk.png' ,
        'https://flagcdn.com/w80/so.png' ,
        'https://flagcdn.com/w80/kr.png' ,
        'https://flagcdn.com/w80/nr.png' ,
        'https://flagcdn.com/w80/dm.png' ,
        'https://flagcdn.com/w80/no.png' ,
        'https://flagcdn.com/w80/tr.png' ,
        'https://flagcdn.com/w80/be.png'
]

let clubs = [
    'https://upload.wikimedia.org/wikipedia/en/9/9f/Karachi_United_Football_Club_logo.png',
    'https://upload.wikimedia.org/wikipedia/en/9/92/Islamabad_United.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/2/2b/Chennai_Super_Kings_Logo.svg/250px-Chennai_Super_Kings_Logo.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/5/56/Real_Madrid_CF.svg/250px-Real_Madrid_CF.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/4/47/FC_Barcelona_%28crest%29.svg/250px-FC_Barcelona_%28crest%29.svg.png',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Juventus_FC_-_logo_black_%28Italy%2C_2020%29.svg/250px-Juventus_FC_-_logo_black_%28Italy%2C_2020%29.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/3/3b/Sevilla_FC_logo.svg/250px-Sevilla_FC_logo.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/c/cf/LogoASMonacoFC2021.svg/250px-LogoASMonacoFC2021.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/a/a7/Paris_Saint-Germain_F.C..svg/250px-Paris_Saint-Germain_F.C..svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/a/a9/Lucknow_Super_Giants_IPL_Logo.svg/250px-Lucknow_Super_Giants_IPL_Logo.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/b/b4/Tottenham_Hotspur.svg/250px-Tottenham_Hotspur.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/2/2d/Leicester_City_crest.svg/250px-Leicester_City_crest.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/3/3f/Nassr_FC_Logo.svg/250px-Nassr_FC_Logo.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/5/5c/Inter_Miami_CF_logo.svg/250px-Inter_Miami_CF_logo.svg.png',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Logo_of_AC_Milan.svg/250px-Logo_of_AC_Milan.svg.png',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Borussia_Dortmund_logo.svg/250px-Borussia_Dortmund_logo.svg.png',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/FC_Bayern_M%C3%BCnchen_logo_%282024%29.svg/250px-FC_Bayern_M%C3%BCnchen_logo_%282024%29.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/7/7a/Manchester_United_FC_crest.svg/250px-Manchester_United_FC_crest.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/0/0c/Liverpool_FC.svg/250px-Liverpool_FC.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/1/13/Real_betis_logo.svg/250px-Real_betis_logo.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/e/eb/Manchester_City_FC_badge.svg/250px-Manchester_City_FC_badge.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/c/cc/Chelsea_FC.svg/250px-Chelsea_FC.svg.png',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Los_Angeles_Galaxy_logo.svg/250px-Los_Angeles_Galaxy_logo.svg.png'
]
function swap() {
    let randomPosition = positionArray[Math.floor(Math.random() * positionArray.length)]
    let randomPlayer = Math.floor(Math.random() * players.length)
    let randomCountry = countries[Math.floor(Math.random() * countries.length)]
    let randomClub = clubs[Math.floor(Math.random() * clubs.length)]
    let randomRate = Math.floor(Math.random() * 100)
    post.innerText = randomPosition
    rate.innerText = randomRate
    Pname.innerText = players[randomPlayer]
    face.src = playerFaces[randomPlayer]
    country.src = randomCountry
    club.src = randomClub
    pace.innerHTML = `PAC <br> ${Math.floor(Math.random()*100)}`
    sho.innerHTML = `SHO <br> ${Math.floor(Math.random()*100)}`
    pass.innerHTML = `PAS <br> ${Math.floor(Math.random()*100)}`
    dri.innerHTML = `DRI <br> ${Math.floor(Math.random()*100)}`
    def.innerHTML = `DEF <br> ${Math.floor(Math.random()*100)}`
    phy.innerHTML = `PHY <br> ${Math.floor(Math.random()*100)}`
}
