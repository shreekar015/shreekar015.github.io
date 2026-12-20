import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "K. Shreekar Patra | BI Developer & Analytics Engineer",
  description: "Portfolio of K. Shreekar Patra — Power BI, Snowflake, dbt, AWS, SQL, Python and enterprise analytics.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}