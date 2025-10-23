# Aplicația de Clasament - React Native

O aplicație React Native cu Expo pentru a depista cel mai bun dintr-un set de obiecte prin sistem de votare.

## Funcționalități

### 1. Sistemul de Clasament
- Utilizatorii pot vizualiza clasamentul final al obiectelor pentru care au votat
- Sistem de votare cu alegeri de câte 2 obiecte până la selecția finală
- Clasamentul este generat automat pe baza alegerilor utilizatorului

### 2. Sistemul de Votare
- Fiecare obiect are nume, descriere și imagine asociată
- Votarea se face prin selecția unuia din 2 obiecte afișate
- Progresul votării este afișat în timp real

### 3. Panoul de Statistici
- Afișează istoricul selecțiilor fiecărui utilizator
- Salvează rezultatele votărilor cu timestamp
- Permite vizualizarea câștigătorilor din votările anterioare

### 4. Înregistrarea Utilizatorului
- Utilizatorul își introduce numele la început
- Numele este salvat pentru statistici și personalizare

## Structura Proiectului

```
ranking-app/
├── App.js                 # Aplicația principală
├── data/
│   ├── objects.json      # Datele obiectelor (nume, descriere, imagine)
│   └── users.json        # Datele utilizatorilor și rezultatele lor
└── README.md
```

## Tehnologii Folosite

- **React Native** cu **Expo**
- **StyleSheet** pentru stilizare (fără librării externe)
- Componente de bază: `View`, `Text`, `FlatList`, `Pressable`, `Image`, `ScrollView`, `TextInput`
- Stocare locală cu fișiere JSON

## Instalare și Rulare

1. Navighează în directorul proiectului:
```bash
cd ranking-app
```

2. Instalează dependențele:
```bash
npm install
```

3. Pornește aplicația:
```bash
npm start
```

4. Scanează QR-ul cu Expo Go pe telefon sau folosește emulatorul

## Cum Funcționează

1. **Înregistrare**: Utilizatorul introduce numele său
2. **Votare**: Se afișează 2 obiecte, utilizatorul alege preferatul
3. **Progres**: Procesul continuă până când toate obiectele sunt votate
4. **Clasament**: Se afișează clasamentul final cu descrierile obiectelor
5. **Statistici**: Utilizatorul poate vedea istoricul votărilor

## Tematica

Aplicația folosește ca exemplu obiecte culinare (mâncăruri din diferite țări) pentru a demonstra sistemul de clasament. Fiecare obiect are:
- Nume atractiv
- Descriere detaliată
- Imagine de calitate

## Caracteristici Tehnice

- **Responsive Design**: Se adaptează la diferite dimensiuni de ecran
- **Stilizare Modernă**: Folosește shadow-uri, border-radius și culori atractive
- **Navigare Intuitivă**: Interfață simplă și ușor de folosit
- **Persistența Datelor**: Rezultatele sunt salvate local

