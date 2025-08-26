import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

import DataGridFooter from './DataGridFooter';

interface DataGridTableProps {
    tableData: any[];
    columns: any[];
    count: number;
    rowsPerPage: number;
    setRowsPerPage: (rowsPerPage: number) => void;
    page: number;
    setPage: (page: number) => void;
    hasCompleteAccess: boolean;
    handleOpen: () => void;
    open: boolean;
    handleClose: () => void;
    modalShow: boolean;
    loading: boolean;
    handlePDFModalOpen: (type: string) => void;
    prevURL: string | null;
    nextURL: string | null;
    searchParams: URLSearchParams;
    setSearchParams: (params: URLSearchParams, options?: { replace?: boolean }) => void;
    setIsDisable: (value: boolean) => void;
    isDisable?: boolean;
    enablePDF?: boolean;
    enableXLSX?: boolean;
}
const DataGridTable: React.FC<DataGridTableProps> = ({
    tableData,
    columns,
    count,
    rowsPerPage,
    setRowsPerPage,
    page,
    setPage,
    hasCompleteAccess,
    handleOpen,
    open,
    handleClose,
    modalShow,
    loading,
    handlePDFModalOpen,
    prevURL,
    nextURL,
    searchParams,
    setSearchParams,
    setIsDisable,
    isDisable,
    enablePDF = false,
    enableXLSX = false,
}) => {
    return (
        <Box id="data-grid">
            <DataGrid
                disableRowSelectionOnClick
                autoHeight
                getRowHeight={() => 'auto'}
                columns={columns}
                localeText={{ noRowsLabel: 'No Data' }}
                rows={tableData}
                slots={{
                    footer: () => (
                        <DataGridFooter
                            tableData={tableData}
                            count={count}
                            rowsPerPage={rowsPerPage}
                            setRowsPerPage={setRowsPerPage}
                            page={page}
                            setPage={setPage}
                            hasCompleteAccess={hasCompleteAccess}
                            handleOpen={handleOpen}
                            open={open}
                            handleClose={handleClose}
                            modalShow={modalShow}
                            loading={loading}
                            handlePDFModalOpen={handlePDFModalOpen}
                            prevURL={prevURL}
                            nextURL={nextURL}
                            searchParams={searchParams}
                            setSearchParams={setSearchParams}
                            setIsDisable={setIsDisable}
                            isDisable={isDisable}
                            enablePDF={enablePDF}
                            enableXLSX={enableXLSX}
                        />
                    ),
                }}
                sx={{
                    '.MuiDataGrid-cell': {
                        minHeight: '50px !important',
                        alignItems: 'flex-start !important',
                        display: 'flex !important',
                    },
                    borderLeft: 'none',
                    '& .MuiDataGrid-menuIcon': { display: 'none' },
                    '& .MuiDataGrid-columnHeaderTitle': {
                        textOverflow: 'unset',
                        color: '#1A1C1F',
                        fontSize: 12,
                        fontWeight: '600',
                    },
                    '.MuiDataGrid-columnHeaders': {
                        bgcolor: '#F3F4FA',
                        borderTopLeftRadius: 0,
                        borderTopRightRadius: 0,
                        minHeight: '60px !important',
                    },
                    '& .MuiDataGrid-withBorderColor:focus-within': { outline: 'none' },
                    '& .MuiDataGrid-withBorderColor': {
                        borderColor: '#F3F4FA',
                        borderBottom: '2px solid #F3F4FA',
                    },
                    '.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-sizeMedium': {
                        backgroundColor: 'unset',
                        color: 'unset',
                    },
                    '& .MuiDataGrid-iconSeparator': { display: 'none' },
                    flexDirection: 'column-reverse !important',
                    borderColor: '#F3F4FA',
                }}
            />
        </Box>
    );
};
export default DataGridTable;
