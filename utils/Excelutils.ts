import xlsx from 'xlsx'

export class Excelutils {

    // filepath
    //  filepath=path.join(__dirname,'../testdata/excel.xlsx')

    //sheetname



    static getExcelData(filepath:string, sheetName: string) {
        try {
            const workbook = xlsx.readFile(filepath)
            const sheet = workbook.Sheets[sheetName]
            const data = xlsx.utils.sheet_to_json(sheet)
            return data
        } catch (error) {
            console.log(error)
        }
    }

}