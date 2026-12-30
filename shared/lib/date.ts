import dayjs from "dayjs";
import relativeTimePlugin from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTimePlugin);

export const relativeTime = (date: string) => dayjs(date).fromNow();

export const formatDate = (date: string) => dayjs(date).format("MMM D, YYYY");
