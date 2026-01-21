let HeroName = "Joe"
let HeroXP = 6001
let HeroLvL = ""

if (HeroXP < 1000) {
    HeroLvL = "Iron"
}
else if     (HeroXP > 1000 && HeroXP <= 2000) {HeroLvL = ("Bronze") 
}
else if     (HeroXP > 2000 && HeroXP <= 5000) {HeroLvL = ("Silver") 
}
else if     (HeroXP > 5000 && HeroXP <= 6000) {HeroLvL = ("Gold") 
}
else if     (HeroXP > 6000 && HeroXP <= 7000) {HeroLvL = ("Platinum") 
}
else if     (HeroXP > 7000 && HeroXP <= 8000) {HeroLvL = ("Diamond") 
}
else if     (HeroXP > 8000 && HeroXP <= 9000) {HeroLvL = ("Ascendent") 
}
else if     (HeroXP > 9000 && HeroXP <= 10000) { HeroLvL = ("Imortal") 
}
else if     (HeroXP > 10000) { HeroXP = ("Radiant") 
}

console.log( 'The hero "' + HeroName + '" is Lvl ' + HeroLvL + " and has " + HeroXP + " XP")






