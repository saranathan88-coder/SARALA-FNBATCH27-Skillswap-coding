export const getSkills = () => {
  return JSON.parse(localStorage.getItem("skills")) || [];
};

export const getTotalSkills = () => {
  return getSkills().length;
};