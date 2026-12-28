"""Erzeugt plan.json fuer das Modell des Legionslagers Inchtuthil.

Lage: Gesamtplan "Inchtuthil LL.png" (Veleius, CC BY-SA 4.0), Vorschau mit 1280 px Breite.
Einzelne Grundrisse: Befundskizzen desselben Autors. Die Massstabsbalken der Einzelskizzen
widersprechen teils den Grabungsmassen; eingepasst wird deshalb auf Textmass und Gesamtplan.
Aufruf: python3 plan.py <Ordner mit den Skizzen> <Ziel plan.json>
Koordinaten: Meter, x nach rechts, z nach unten im Plan, Nullpunkt = Kreuzung der Lagerhauptstrassen.
"""
import sys, json, os
import numpy as np
from PIL import Image
from contourpy import contour_generator

Q, ZIEL = sys.argv[1], sys.argv[2]
PXM = 685 / 400            # Massstabsbalken des Gesamtplans: 685 px = 400 m
X0, Z0 = 526, 634
def mx(x): return round((x - X0) / PXM, 2)
def mz(y): return round((y - Z0) / PXM, 2)
def kasten(x1, y1, x2, y2): return [mx(x1), mz(y1), mx(x2), mz(y2)]
def mitte(k, b, t):        # Kasten mit Textmassen b x t um die Planmitte
    cx, cz = (k[0] + k[2]) / 2, (k[1] + k[3]) / 2
    return [round(cx - b / 2, 2), round(cz - t / 2, 2), round(cx + b / 2, 2), round(cz + t / 2, 2)]

aus = {'baracken': [], 'koepfe': [], 'tabernae': [], 'speicher': [], 'grundrisse': {}, 'leer': [], 'reste': []}

# ---------- Kasernen: Richtung 'x' = Zeile, 'z' = Spalte; offen = Seite der Veranda ----------
B, L = 8.2, 61.0
def block(name, ri, laengs, quer, kopfl, kopfq, erste=1):
    v = erste
    for i, (q, kq) in enumerate(zip(quer, kopfq)):
        if ri == 'x': k = kasten(laengs[0], q[0], laengs[1], q[1]); k = mitte(k, L, B); h = mitte(kasten(kopfl[0], kq[0], kopfl[1], kq[1]), 22.2, min(11.6, (kq[1] - kq[0]) / PXM - .4))
        else: k = kasten(q[0], laengs[0], q[1], laengs[1]); k = mitte(k, B, L); h = mitte(kasten(kq[0], kopfl[0], kq[1], kopfl[1]), min(11.6, (kq[1] - kq[0]) / PXM - .4), 22.2)
        aus['baracken'].append(dict(k=k, ri=ri, v=v, n=14, g=name)); aus['koepfe'].append(dict(k=h, ri=ri, g=name)); v = -v

block('k910', 'x', (212, 317), [(186, 204), (220, 236), (237, 253), (269, 286), (288, 304), (320, 336)], (170, 209), [(186, 209), (216, 236), (237, 257), (265, 286), (288, 309), (315, 336)])
block('k910', 'z', (225, 331), [(321, 338), (354, 370), (372, 389), (405, 421), (422, 438), (454, 472)], (182, 222), [(322, 343), (349, 371), (373, 393), (402, 421), (422, 443), (450, 473)])
block('k78', 'z', (221, 328), [(588, 604), (620, 636), (638, 654), (671, 687), (688, 704), (721, 738)], (179, 219), [(588, 609), (615, 637), (639, 659), (668, 687), (688, 709), (716, 739)])
block('k78', 'x', (742, 847), [(178, 195), (210, 226), (229, 245), (262, 277), (278, 294), (311, 329)], (850, 889), [(178, 199), (205, 227), (229, 249), (258, 277), (278, 299), (306, 329)])
block('k6', 'x', (739, 845), [(446, 464), (479, 496), (497, 514), (531, 547), (548, 563), (579, 598)], (847, 887), [(447, 468), (474, 496), (497, 518), (526, 546), (547, 568), (574, 598)])
block('k45', 'x', (745, 850), [(778, 797), (812, 829), (830, 845), (862, 878), (880, 897), (912, 929)], (853, 892), [(778, 801), (808, 829), (830, 849), (857, 878), (880, 902), (908, 929)])
block('k45', 'z', (781, 887), [(592, 610), (625, 640), (641, 656), (673, 689), (690, 706), (721, 737)], (889, 928), [(590, 613), (619, 639), (640, 661), (668, 690), (690, 711), (716, 738)])
block('k23', 'z', (784, 890), [(323, 341), (357, 373), (374, 390), (406, 423), (424, 441), (457, 474)], (892, 932), [(322, 345), (352, 373), (374, 394), (402, 423), (424, 446), (452, 473)])
block('k23', 'x', (209, 315), [(781, 800), (816, 832), (833, 848), (865, 881), (883, 900), (916, 932)], (168, 207), [(781, 804), (811, 832), (833, 852), (861, 881), (883, 905), (911, 932)])
v = 1
for q in [(170, 185), (199, 214), (216, 231), (243, 258), (260, 275), (286, 301), (303, 318), (329, 344), (346, 361)]:
    aus['baracken'].append(dict(k=mitte(kasten(q[0], 455, q[1], 565), B, 64), ri='z', v=v, n=14, g='k1')); v = -v
aus['baracken'].append(dict(k=mitte(kasten(374, 456, 389, 559), B, 60), ri='z', v=0, n=14, g='k1'))
aus['baracken'].append(dict(k=kasten(421, 455, 434.6, 559), ri='z', v=-1, n=14, g='k1x', eins=1))

# ---------- Tabernae: s = offene Seite ----------
def tab(x1, y1, x2, y2, n, s, g='tab', p=1): aus['tabernae'].append(dict(k=kasten(x1, y1, x2, y2), n=n, s=s, g=g, p=p))
for a in [(170, 606, 220, 623, 4), (222, 606, 317, 623, 9), (324, 606, 368, 623, 4), (375, 606, 437, 623, 6), (762.6, 602, 888, 620, 12)]: tab(*a, 's')
for a in [(169, 653, 202, 670, 3), (209, 653, 245, 670, 3), (248, 653, 364, 670, 11), (373, 652, 513, 668, 15), (543, 651, 735, 667, 20), (741, 651, 783, 667, 4)]: tab(*a, 'n')
for a in [(497, 669, 513, 718, 5), (497, 723, 513, 769, 4), (497, 778, 513, 926, 14), (436, 455, 451, 578, 13)]: tab(*a, 'o')
for a in [(543, 668, 560, 717, 5), (543, 777, 561, 926, 14), (540, 180, 556, 297, 11)]: tab(*a, 'w')
tab(294, 342, 311, 365, 2, 'o', 'fabtab'); tab(438, 339, 454, 364, 2, 'o', 'fabtab'); tab(438, 423, 453, 448, 2, 'o', 'fabtab')
tab(292, 422, 316, 447, 2, 'o', 'fabtab', 0)
# nur Rueckwand oder Ecke erfasst
aus['reste'] = [dict(p=[[mx(x), mz(y)] for x, y in l], g=g) for l, g in [
    ([(516, 182), (502, 182), (502, 260)], 'rest'), ([(502, 265), (502, 276)], 'rest'), ([(783, 667), (888, 667), (888, 649), (883, 649)], 'rest'),
    ([(747, 606), (747, 602), (762, 602)], 'rest'), ([(688, 670), (740, 670), (740, 686)], 'rest'), ([(732, 671), (732, 711)], 'rest')]]
# ---------- Speicher ----------
for n, k, r in [('I', (565, 832, 588, 905), 'z'), ('II', (797, 418, 871, 440), 'x'), ('III/IV', (476, 202, 496, 276), 'z'), ('III/IV', (562, 202, 583, 276), 'z'), ('V/VI', (188, 350, 262, 376), 'x'), ('V/VI', (189, 414, 263, 440), 'x')]:
    aus['speicher'].append(dict(k=mitte(kasten(*k), *((41.5, 12.8) if r == 'x' else (12.8, 41.5))), ri=r, nr=n))
# ---------- bewusst leere Bauplaetze ----------
for g, k in [('leerPraet', (590, 462, 728, 592)), ('leerTrib', (170, 676, 243, 722)), ('leerTrib', (329, 676, 402, 722)), ('leerTrib', (566, 676, 640, 722)), ('leerTrib', (648, 676, 722, 722)), ('leerSp', (474, 832, 494, 905)), ('leerSp', (797, 350, 871, 374)), ('leerReiter', (640, 728, 888, 771))]:
    aus['leer'].append(dict(k=kasten(*k), g=g))

# ---------- Grundrisse aus den Skizzen ----------
def vereinfache(p, eps):
    p = np.asarray(p)
    if len(p) < 4: return p
    i = int(np.argmax(((p - p[0]) ** 2).sum(1)))
    def dp(a):
        if len(a) < 3: return a
        d = a[-1] - a[0]; l = np.hypot(*d)
        ab = np.abs(d[0] * (a[:, 1] - a[0, 1]) - d[1] * (a[:, 0] - a[0, 0])) / l if l > 1e-9 else np.hypot(*(a - a[0]).T)
        j = int(ab.argmax())
        return np.vstack([dp(a[:j + 1])[:-1], dp(a[j:])]) if ab[j] > eps else np.vstack([a[0], a[-1]])
    return np.vstack([dp(p[:i + 1])[:-1], dp(np.vstack([p[i:], p[:1]]))[:-1]])

def skizze(datei, fenster, ziel, name, drehen=False, duenn=1.0, weg=(), breite=None, blau=False):
    """fenster in Pixeln der Skizze; ziel = Kasten in m; duenn = Meter, um die der Graben beidseits schmaler wird."""
    im = Image.open(os.path.join(Q, datei)).convert('RGB')
    f = im.width / breite if breite else 1
    a = np.asarray(im).astype(int); x1, y1, x2, y2 = [int(round(q * f)) for q in fenster]
    a = a[y1:y2, x1:x2]; r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = (r < 140) & (r - b > 25) & (g < 110)
    for w in weg:
        u1, v1, u2, v2 = [int(round(q * f)) for q in w]; m[max(0, v1 - y1):max(0, v2 - y1), max(0, u1 - x1):max(0, u2 - x1)] = False
    ys, xs = np.where(m); bx, by = (xs.min(), xs.max() + 1), (ys.min(), ys.max() + 1)
    M = np.pad(m.astype(float), 4)
    if drehen: sx, sz = (ziel[2] - ziel[0]) / (by[1] - by[0]), (ziel[3] - ziel[1]) / (bx[1] - bx[0])
    else: sx, sz = (ziel[2] - ziel[0]) / (bx[1] - bx[0]), (ziel[3] - ziel[1]) / (by[1] - by[0])
    # weich zeichnen und hoehere Schwelle nehmen: Wand steht schmaler als ihr Graben
    n = max(0, int(round(duenn / ((sx + sz) / 2))))
    for _ in range(n):
        M = np.minimum.reduce([M, np.roll(M, 1, 0), np.roll(M, -1, 0), np.roll(M, 1, 1), np.roll(M, -1, 1)])
    for _ in range(2): M = (M + np.roll(M, 1, 0) + np.roll(M, -1, 0) + np.roll(M, 1, 1) + np.roll(M, -1, 1)) / 5
    pol, off = contour_generator(z=M, fill_type='OuterOffset').filled(.5, 9)
    wand = []
    for p, o in zip(pol, off):
        ringe = []
        for i in range(len(o) - 1):
            q = p[o[i]:o[i + 1] - 1] - 4 + .5
            u, w = q[:, 0] - bx[0], q[:, 1] - by[0]
            t = np.c_[ziel[0] + w * sx, ziel[3] - u * sz] if drehen else np.c_[ziel[0] + u * sx, ziel[1] + w * sz]
            t = vereinfache(t, .09)
            x, z = t[:, 0], t[:, 1]; fl = abs(np.dot(x, np.roll(z, 1)) - np.dot(z, np.roll(x, 1))) / 2
            if len(t) >= 3 and fl > .05: ringe.append([[round(float(c), 2) for c in e] for e in t])
            elif i == 0: break
        if ringe: wand.append(ringe)
    aus['grundrisse'][name] = dict(k=[round(q, 2) for q in ziel], w=wand)
    print(f'{name:9} Teile {len(wand):3}  Punkte {sum(len(r) for t in wand for r in t):4}  {sx:.4f}/{sz:.4f} m je px, Verzerrung {abs(sx / sz - 1) * 100:.1f} %, abgetragen {n} px')

# Zenturionenhaeuser: Der Text nennt 18,9 m Tiefe, Gesamtplan und Einzelskizzen zeigen uebereinstimmend rund 22-23 m; hier nach den Zeichnungen.
# Fensterangaben: Kontaktbogen-Koordinaten der Haeuser, umgerechnet auf 760x620-Vorschau (minus 5 Rand)
def vorschau(datei, x1, y1, x2, y2, zelle=(0, 0)):
    w, h = Image.open(os.path.join(Q, datei)).size; s = min(760 / w, 620 / h)
    return [(x1 - 5 - zelle[0]) / s, (y1 - 5 - zelle[1]) / s, (x2 - 5 - zelle[0]) / s, (y2 - 5 - zelle[1]) / s]

P = 'Befundskizze_Principia_Inchtuthil.png'
skizze(P, (165, 200, 840, 938), mitte(kasten(491, 516, 567, 595), 42.7, 46), 'principia', duenn=.13, weg=[(500, 680, 525, 702), (168, 934, 860, 950)])
F = 'BS_Fabrica_Inchtuthil.png'
fk = mitte(kasten(323, 341, 419, 446), 58.2, 59.7)
skizze(F, (100, 360, 1610, 1775), fk, 'fabrica', True, duenn=.22, breite=1708, weg=[(370, 645, 432, 722), (275, 1050, 334, 1152), (208, 1558, 323, 1662), (445, 1641, 544, 1717), (440, 425, 630, 442), (775, 795, 862, 813)])
H = 'Befundskizze_Hospital_Inchtuthil.png'
skizze(H, (88, 45, 622, 890), mitte(kasten(596, 335, 755, 443), 91.44, 58.52), 'hospital', True, duenn=.1, weg=[(272, 405, 447, 436), (512, 408, 550, 430), (124, 138, 138, 150), (298, 214, 310, 226), (155, 75, 166, 85), (318, 848, 326, 862), (349, 853, 374, 864), (390, 853, 407, 871), (511, 552, 523, 564), (576, 456, 596, 470), (584, 615, 594, 624)])
A = 'BS_Tribunenhaus_I_Inchtuthil.png'
skizze(A, vorschau(A, 112, 121, 558, 440), mitte(kasten(815, 669, 888, 722), 42.06, 28.95), 'haus1', duenn=.2)
A = 'BS_Scamnun_Tribonorum_Haus_II_Inchtuthil.png'
skizze(A, vorschau(A, 912, 112, 1372, 440, (770, 0)), mitte(kasten(741, 669, 813, 722), 42.06, 28.95), 'haus2', duenn=.2, weg=[vorschau(A, 1212, 227, 1254, 275, (770, 0)), vorschau(A, 1232, 291, 1256, 319, (770, 0))])
A = 'BS_Tribunenhaus_III_Inchtuthil.png'
skizze(A, vorschau(A, 111, 841, 558, 1086, (0, 650)), mitte(kasten(407, 669, 495, 722), 50.3, 28.95), 'haus3', duenn=0, weg=[vorschau(A, 153, 1046, 169, 1076, (0, 650)), vorschau(A, 171, 1012, 189, 1026, (0, 650)), vorschau(A, 483, 1050, 499, 1078, (0, 650))])
A = 'BS_Tribunenhaus_IV_Inchtuthil.png'
skizze(A, vorschau(A, 882, 770, 1332, 1090, (770, 650)), mitte(kasten(248, 671, 324, 722), 42.06, 28.95), 'haus4', duenn=.2)
A = 'BS_Zenturionenhaus_I_LL_Inchtuthil.png'
skizze(A, vorschau(A, 144, 147, 463, 357.5), mitte(kasten(375, 564, 437, 605), 35, 23.2), 'zent1', duenn=0, weg=[vorschau(A, 433, 226, 447, 240)])
A = [n for n in os.listdir(Q) if n.startswith('BS_Zenturionenh') and 'II_und' in n][0]
skizze(A, vorschau(A, 922, 179, 1195, 427, (770, 0)), mitte(kasten(272, 568, 317, 605), 25, 21.6), 'zent3', duenn=0)
skizze(A, vorschau(A, 1237, 179, 1503, 427, (770, 0)), mitte(kasten(322, 566, 366, 605), 25, 22), 'zent2', duenn=0)
A = 'BS_Hallenbau_Inchtuthil.png'
skizze(A, vorschau(A, 1082, 790, 1412, 1026, (770, 650)), kasten(560.5, 722.5, 625, 770.5), 'halle', duenn=.12, weg=[vorschau(A, 1075, 958, 1090, 1002, (770, 650))])
A = 'BS_Scamnun_tribonorum_GG_West_Inchtuthil.png'
skizze(A, vorschau(A, 896, 143, 1262, 351, (770, 0)), kasten(241, 731, 314, 775), 'west', duenn=0)
skizze(A, vorschau(A, 1284, 255, 1425, 356, (770, 0)), kasten(318, 755, 346, 775), 'westf', duenn=0)
A = 'BS_Scamnun_tribonorum_GG_Ost_Inchtuthil.png'
skizze(A, vorschau(A, 53, 227, 155, 320), kasten(350, 753, 373, 775), 'ost1', duenn=0)
skizze(A, vorschau(A, 194, 126, 257, 219), kasten(384, 731, 397, 750), 'ost2', duenn=0)
skizze(A, vorschau(A, 396, 121, 501, 219), kasten(419, 722, 443, 743), 'ost3', duenn=0)
skizze(A, vorschau(A, 540, 130, 605, 219), kasten(453, 724, 467, 743), 'ost4', duenn=0)
A = 'Inchtuthil_Kasernen_Nordblock_Raetendura.png'
for j, (y1, y2, q) in enumerate([(140, 257, 18), (296, 404, 19)]):
    skizze(A, (668, y1, 882, y2), aus['koepfe'][q]['k'], f'kopf{j + 1}', duenn=0, weg=[(780, 200, 800, 218), (860, 385, 876, 398), (672, 314, 692, 334), (697, 305, 710, 319)])
    aus['koepfe'][q]['plan'] = 1

# Zenturionenhaeuser IV und V: nur im Gesamtplan gezeichnet, Waende von dort abgelesen (4-fache Vergroesserung)
def ausplan(name, k, linien, d=.42):
    f = lambda x, y: (mx(160 + x / 4), mz(440 + y / 4)); w = []
    x1, y1, x2, y2 = k
    for a, b, c, e in [(x1, y1, x2, y1), (x1, y2, x2, y2), (x1, y1, x1, y2), (x2, y1, x2, y2)] + linien:
        (p, q), (u, v) = f(a, b), f(c, e); w.append([[[round(p - d / 2, 2), round(q - d / 2, 2)], [round(u + d / 2, 2), round(q - d / 2, 2)], [round(u + d / 2, 2), round(v + d / 2, 2)], [round(p - d / 2, 2), round(v + d / 2, 2)]]])
    aus['grundrisse'][name] = dict(k=[*f(x1, y1), *f(x2, y2)], w=w)
ausplan('zent5', (45, 517, 229, 652), [(80, 517, 80, 652), (80, 551, 229, 551), (80, 613, 229, 613), (45, 557, 80, 557), (45, 598, 80, 598), (106, 517, 106, 551), (106, 613, 106, 652), (192, 551, 192, 613), (192, 581, 229, 581)])
ausplan('zent4', (259, 520, 435, 652), [(259, 551, 435, 551), (259, 612, 435, 612), (308, 520, 308, 612), (340, 612, 340, 652)])
# kurzer Bau und ungeteilter Block bei der ersten Kohorte, zwei Kammern vor dem Hallenbau
aus['baracken'].append(dict(k=kasten(390, 494, 403.5, 560.5), ri='z', v=1, n=9, g='k1x'))
aus['koepfe'].append(dict(k=kasten(391, 457, 406.5, 491), ri='z', g='k1x'))
tab(543, 723, 560, 735, 1, 'w', 'halle'); tab(543, 758, 560, 770, 1, 'w', 'halle')

# heutige Kante des Plateaus aus dem Gesamtplan
aus['kante'] = [[mx(x), mz(y)] for x, y in [(0, 64), (133, 104), (238, 137), (342, 171), (445, 162), (527, 149), (570, 143), (582, 136), (615, 135), (650, 145), (686, 146), (695, 140), (755, 133), (827, 131), (845, 143), (885, 147), (910, 155), (936, 151), (1000, 132), (1100, 110), (1180, 88), (1279, 69)]]
# Umwehrung: Aussenflucht der Steinmauer im Plan
aus['mauer'] = kasten(133, 145, 922, 965)
aus['nord'] = 23
print('Mauer aussen', round(aus['mauer'][2] - aus['mauer'][0], 1), 'x', round(aus['mauer'][3] - aus['mauer'][1], 1), 'm')
print('Kasernen', len(aus['baracken']), 'Kopfbauten', len(aus['koepfe']), 'Tabernae-Kammern', sum(t['n'] for t in aus['tabernae']))
json.dump(aus, open(ZIEL, 'w'), separators=(',', ':')); print(os.path.getsize(ZIEL) // 1024, 'KB')
