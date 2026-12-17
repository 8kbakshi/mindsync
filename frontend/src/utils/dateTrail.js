export const getLastSevenDayKeys = () => {
  const keys = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - offset);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    keys.push(`${year}-${month}-${day}`);
  }
  return keys;
};

export const CATEGORIES = ['Focus', 'Health', 'Reading', 'Calm', 'Movement'];
export const MOODS = ['Calm', 'Gentle', 'Focused', 'Tired', 'Restless'];
