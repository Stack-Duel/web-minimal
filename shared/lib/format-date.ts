const formatter = new Intl.DateTimeFormat("en", { dateStyle: "medium" });

export const formatDate = (date: string) => formatter.format(new Date(date));
