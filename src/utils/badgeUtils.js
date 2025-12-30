import champions from '../assets/badges/champions.png';
import finalists from '../assets/badges/finalists.png';
import semifinalists from '../assets/badges/semi-finalists.png';
import quarterfinalists from '../assets/badges/quarter-finalists.png';
import partialoctofinalists from '../assets/badges/partial-octo-finalists.png';
import octofinalists from '../assets/badges/octo-finalists.png';
import noviceChampions from '../assets/badges/novice-champions.png';
import noviceFinalists from '../assets/badges/novice-finalists.png';
import noviceSemifinalists from '../assets/badges/novice-semi-finalists.png';

export const OUTROUND_PRIORITY = {
    "Grand Final": 1,
    "Semifinals": 2,
    "Quarterfinals": 3,
    "Partial Octofinals": 4,
    "Octofinals": 5,
    "Novice Finals": 6,
    "Novice Semifinals": 7
};

const BADGE_IMAGES = {
    "Champions": champions,
    "Finalist": finalists,
    "Semifinals": semifinalists,
    "Quarterfinals": quarterfinalists,
    "Partial Octofinals": partialoctofinalists,
    "Octofinals": octofinalists,
    "Novice Champions": noviceChampions,
    "Novice Finals": noviceFinalists,
    "Novice Semifinals": noviceSemifinalists
};


export const getBadgeInfo = (furthestRounds, tournamentsDebated = 0) => {
    // Find the best round reached
    let bestRound = null;
    let bestPriority = Infinity;

    for (const round of furthestRounds) {
        const priority = OUTROUND_PRIORITY[round.roundName];
        if (priority !== undefined && priority < bestPriority) {
            bestPriority = priority;
            bestRound = round;
        }
    }

    // Count championships won
    const championshipsWon = furthestRounds.filter(
        round => round.roundName === "Grand Final" && round.won === true
    ).length;
    
    // Count total finalist titles
    const finalistTitles = furthestRounds.filter(
        round => round.roundName === "Grand Final" && round.won === false
    ).length;

    //Count novice championships won
    const noviceChampionshipsWon = furthestRounds.filter(
        round => round.roundName === "Novice Finals" && round.won === true
    ).length;
    // Count total novice finalist titles
    const noviceFinalistTitles = furthestRounds.filter(
        round => round.roundName === "Novice Finals" && round.won === false
    ).length;

    if (championshipsWon > 0) {
        const text = championshipsWon === 1 ? "CHAMPION" : `${championshipsWon}X CHAMPION`;
        return { text, subtext: "tournament champion this season", badge: champions };
    } else if (finalistTitles > 0) {
        const text = finalistTitles === 1 ? "FINALIST" : `${finalistTitles}X FINALIST`;
        return { text, subtext: "tournament finalist this season", badge: finalists };
    } else if (bestRound) {
        if (bestRound.roundName === "Novice Finals" && noviceChampionshipsWon > 0) {
            const text = noviceChampionshipsWon === 1 ? "NOVICE CHAMPION" : `${noviceChampionshipsWon}X NOVICE CHAMPION`;
            return { text, subtext: "novice tournament champion this season", badge: noviceChampions };
        }
        if (bestRound.roundName === "Novice Finals" && noviceFinalistTitles > 0) {
            const text = noviceFinalistTitles === 1 ? "NOVICE FINALIST" : `${noviceFinalistTitles}X NOVICE FINALIST`;
            return { text, subtext: "novice tournament finalist this season", badge: noviceFinalists };
        }

        const roundName = bestRound.roundName;
        const count = furthestRounds.filter(r => r.roundName === roundName).length;
        // add 'ist' to round names that need it
        const roundNameWithoutS = roundName.endsWith('s') ? roundName.slice(0, -1) : roundName;
        const text = count === 1 ? roundNameWithoutS +"ist" : `${count}X ${roundNameWithoutS}ist`;
        const badgeImage = BADGE_IMAGES[roundName] || null;
        const subtext = `reached ${roundName} this season`;
        return { text, subtext, badge: badgeImage };
    } else {
        const text = "DEBATER";
        const subtext = `${tournamentsDebated} tournament${tournamentsDebated !== 1 ? 's' : ''} this season`;
        return { text, subtext, badge: null };
    }
};
