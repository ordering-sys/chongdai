// Keep Next.js SSR on the browser bundle, which omits Node streaming and S3.
declare module "exceljs/dist/exceljs.min.js" {
  export { Workbook } from "exceljs";
}
