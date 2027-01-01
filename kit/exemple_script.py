import json
S=[
[["n","Dans ma ville, quand tu mens, tu grandis de dix centimètres.","Dans ma ville, quand tu mens, tu grandis de 10 centimètres.",.22]],
[["n","Mon voisin dit qu'il adore son travail.","Mon voisin dit qu’il adore son travail.",.12],["n","Deux mètres quarante.","2 mètres 40.",.28]],
[["n","Ma prof dit qu'il n'y a pas de question bête.","Ma prof dit qu’il n’y a pas de question bête.",.12],["n","Elle fait cours par la fenêtre.","Elle fait cours par la fenêtre.",.28]],
[["n","Ma mère m'a dit qu'il ne restait plus de gâteau.","Ma mère m’a dit qu’il ne restait plus de gâteau.",.12],["n","Depuis, elle change les ampoules sans escabeau.","Depuis, elle change les ampoules sans escabeau.",.28]],
[["n","Et le maire.","Et le maire…",.3],["n","Le maire, personne n'a jamais vu son visage.","Le maire, personne n’a jamais vu son visage.",.35]],
[["n","Moi, je dis toujours la vérité.","Moi, je dis toujours la vérité.",.45],["n","Du coup, je suis le plus petit de la ville.","Du coup, je suis le plus petit de la ville.",.12],["n","Tout le monde m'appelle la gomme.","Tout le monde m’appelle la gomme.",.35]],
[["n","Un matin, plus d'eau. Nulle part.","Un matin, plus d’eau. Nulle part.",.15],["n","Le grand tuyau sous la ville est bouché.","Le grand tuyau sous la ville est bouché.",.12],["n","Et ils sont tous trop grands pour entrer dedans.","Et ils sont tous trop grands pour entrer dedans.",.3]],
[["n","Alors, toute la ville se retourne.","Alors toute la ville se retourne.",.35],["n","Vers moi.","Vers moi.",.55]],
[["n","Le maire se penche, et il me dit :","Le maire se penche, et il me dit :",.15],["m","T'inquiète pas, petit. C'est sans danger.","« T’inquiète pas, petit. C’est sans danger. »",.3],["n","Il vient de prendre dix centimètres.","Il vient de prendre 10 centimètres.",.35]],
[["n","Je rampe dans le noir pendant une heure.","Je rampe dans le noir pendant une heure.",.55],["n","Et tout au bout, il y a une porte.","Et tout au bout, il y a une porte.",.4]],
[["n","Derrière la porte, un vieux monsieur.","Derrière la porte, un vieux monsieur.",.12],["n","Grand comme un pouce.","Grand comme un pouce.",.3]],
[["v","Enfin un visiteur ! Moi, je n'ai jamais menti de ma vie.","« Enfin un visiteur ! Moi, je n’ai jamais menti de ma vie. »",.2],["v","Ici, on est tous nés à ma taille.","« Ici, on est tous nés à ma taille. »",.4]],
[["n","Puis il sort une règle, et il me mesure.","Puis il sort une règle, et il me mesure.",.15],["n","Un mètre quinze.","1 mètre 15.",.45],["v","Toi, mon petit, tu as menti onze fois.","« Toi, mon petit, tu as menti 11 fois. »",1.5]],
[["n","J'ai crié : c'est même pas vrai !","J’ai crié : « C’est même pas vrai ! »",.3],["n","Et j'ai grandi de dix centimètres.","Et j’ai grandi de 10 centimètres.",.2],["n","Depuis, je suis coincé dans le tuyau.","Depuis, je suis coincé dans le tuyau.",.45]],
[["n","Alors si ton lavabo se bouche, ce soir,","Alors si ton lavabo se bouche ce soir…",.45],["n","ce n'est pas moi.","ce n’est pas moi.",2.9]]]
json.dump(S,open('script.json','w'),ensure_ascii=False)
