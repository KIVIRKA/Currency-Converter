export const filterOption = (candidate: any, input: string) =>
  candidate.data.searchText.includes(input.toLowerCase());
