import React from 'react';

import CloseIcon from '@mui/icons-material/Close';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import KeyboardArrowLeftRoundedIcon from '@mui/icons-material/KeyboardArrowLeftRounded';
import KeyboardArrowRightRoundedIcon from '@mui/icons-material/KeyboardArrowRightRounded';
import {
    Box,
    Button,
    IconButton,
    Modal,
    TableCell,
    TableFooter,
    TablePagination,
    TableRow,
    Typography,
    CircularProgress,
    useTheme,
} from '@mui/material';
import { modalStyle } from 'apps/altius/src/app/styles/modalStyles';


interface DataGridFooterProps {
    tableData: any[];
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

const DataGridFooter: React.FC<DataGridFooterProps> = ({
    tableData,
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
    function TablePaginationActions(props: any) {
        const theme = useTheme();
        const { page, onPageChange } = props;

        const handleBackButtonClick = (event: any) => {
            setIsDisable(true);
            if (prevURL !== null) {
                searchParams.set('page', (page - 1).toString());
                searchParams.set('cursor', prevURL);
                setSearchParams(searchParams, { replace: true });
            }
            onPageChange(event, page - 1);
        };

        const handleNextButtonClick = (event: any) => {
            setIsDisable(true);
            if (nextURL !== null) {
                searchParams.set('page', (page + 1).toString());
                searchParams.set('cursor', nextURL);
                setSearchParams(searchParams, { replace: true });
            }
            onPageChange(event, page + 1);
        };

        return (
            <Box sx={{ flexShrink: 0, ml: 2.5, fontWeight: '600' }}>
                <IconButton
                    onClick={handleBackButtonClick}
                    disabled={!prevURL || isDisable}
                    aria-label="previous page"
                >
                    {theme.direction === 'rtl' ? (
                        <KeyboardArrowRightRoundedIcon
                            sx={{ fontWeight: '700', background: 'red', color: '#1A1C1F' }}
                        />
                    ) : (
                        <KeyboardArrowLeftRoundedIcon
                            sx={{
                                fontWeight: '700',
                                background: '#F3F4FA',
                                color: prevURL === null || isDisable ? '#1a1c1f2e !important' : '',
                            }}
                        />
                    )}
                </IconButton>
                <IconButton
                    onClick={handleNextButtonClick}
                    aria-label="next page"
                    disabled={!nextURL || isDisable}
                >
                    {theme.direction === 'rtl' ? (
                        <KeyboardArrowLeftRoundedIcon
                            sx={{ fontWeight: '700', background: '#F3F4FA', color: '#1A1C1F' }}
                        />
                    ) : (
                        <KeyboardArrowRightRoundedIcon
                            sx={{
                                fontWeight: '700',
                                background: '#F3F4FA',
                                color: nextURL === null || isDisable ? '#1a1c1f2e !important' : '',
                            }}
                        />
                    )}
                </IconButton>
            </Box>
        );
    }

    const handleChangeRowsPerPage = (event: any) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleChangePage = (event: any, newPage: any) => {
        setPage(newPage);
    };
    return (
        <TableFooter>
            <TableRow
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    width: '100%',
                    justifyContent: 'space-between',
                    borderBottom: '0',
                    backgroundColor: 'white',
                    '.MuiTableCell-root': { borderBottom: '0' },
                }}
            >
                <TableCell
                    component="p"
                    sx={{
                        fontSize: '18px',
                        fontWeight: '600',
                        color: '#1A1C1F',
                        padding: '8px 24px',
                    }}
                >
                    {' '}
                    Search Results{' '}
                </TableCell>
                <TablePagination
                    sx={{
                        padding: 0,
                        marginRight: { xs: 0, sm: '130px' },
                        '.MuiTablePagination-selectLabel': {
                            fontWeight: 500,
                            marginRight: '4px',
                        },
                        '.MuiTablePagination-displayedRows': {
                            fontWeight: 500,
                            marginLeft: { xs: '8px', sm: '16px' },
                        },
                        '.MuiTablePagination-toolbar': {
                            padding: '0px !important',
                            minHeight: '32px',
                        },
                        '.MuiTablePagination-input': {
                            margin: '0px 8px',
                        },
                        '.MuiButtonBase-root.MuiIconButton-root': {
                            padding: '4px',
                            minWidth: '32px',
                        },
                        '.MuiIconButton-root': {
                            '&:focus': {
                                transition: 'none',
                                boxShadow: 'none',
                                outline: 'none',
                            },
                        },
                        svg: { color: '#1a1c1f', fontSize: '28px' },
                        '@media (max-width: 850px)': {
                            width: '100%',
                            display: 'flex',
                            justifyContent: 'flex-start',
                            order: 3,
                        },
                    }}
                    rowsPerPageOptions={tableData.length > 0 ? [25, 50, 75, 100] : [0]}
                    colSpan={3}
                    count={count}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    SelectProps={{
                        inputProps: { 'aria-label': 'show' },
                        native: true,
                        IconComponent: KeyboardArrowDownRoundedIcon,
                        MenuProps: {
                            anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
                            transformOrigin: { vertical: 'top', horizontal: 'left' },
                            style: {
                                backgroundColor: 'lightblue',
                                textAlign: 'center',
                                color: '#1A1C1F',
                                fontWeight: '600',
                            },
                        },
                        style: {
                            paddingRight: '4px',
                            color: '#1A1C1F',
                            borderRadius: '4px',
                            textAlign: 'center',
                            backgroundColor: '#F3F4FA',
                            fontWeight: '600',
                        },
                    }}
                    labelRowsPerPage="Show"
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    ActionsComponent={TablePaginationActions}
                    style={{ fontWeight: '700', color: '#1A1C1F' }}
                />

                <Box>
                    {hasCompleteAccess && (
                        <Button
                            id="sna-sr-btn-export"
                            variant="text"
                            color="primary"
                            onClick={handleOpen}
                            sx={{
                                fontSize: '14px',
                                textTransform: 'capitalize',
                                fontWeight: '600',
                                color: '#212D98',
                                '&:hover': { backgroundColor: 'transparent' },
                                paddingRight: '24px',
                            }}
                            disabled={tableData.length === 0}
                        >
                            <span style={{ display: 'flex' }}>
                                <img
                                    src={Upload}
                                    alt=""
                                    style={{
                                        marginRight: '8px',
                                        opacity: tableData.length === 0 ? 0.5 : 1,
                                    }}
                                />
                                <Box sx={{ display: { xs: 'none', sm: 'inline' } }}>Export Data</Box>
                            </span>
                        </Button>
                    )}
                    <Modal
                        open={open}
                        onClose={handleClose}
                        aria-labelledby="modal-modal-title"
                        aria-describedby="modal-modal-description"
                    >
                        <Box sx={modalStyle}>
                            <IconButton
                                aria-label="close"
                                onClick={handleClose}
                                sx={{
                                    position: 'absolute',
                                    right: 8,
                                    top: 8,
                                    color: (theme) => theme.palette.grey[500],
                                }}
                            >
                                <CloseIcon />
                            </IconButton>
                            {modalShow ? (
                                <Box
                                    sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: 2,
                                        padding: 2,
                                        textAlign: 'center',
                                    }}
                                >
                                    {loading && <CircularProgress sx={{ color: '#212D98' }} />}
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            fontWeight: '600',
                                            textAlign: 'center',
                                            border: 'none',
                                            borderColor: 'none',
                                            borderRadius: '12px',
                                        }}
                                    >
                                        Please wait until the file is downloaded
                                        <br /> and Do not refresh the page
                                    </Typography>
                                </Box>
                            ) : (
                                <>
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            fontWeight: '900',
                                            textAlign: 'center',
                                            marginBottom: '32px',
                                            border: 'none',
                                            borderColor: 'none',
                                            borderRadius: '12px',
                                        }}
                                    >
                                        Export all {count} results as
                                    </Typography>

                                    <div
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'row',
                                            justifyContent: 'center',
                                            gap: '24px',
                                        }}
                                    >
                                        {enablePDF && (
                                            <div
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => handlePDFModalOpen('PDF')}
                                            >
                                                <img
                                                    src={Pdf}
                                                    alt="PDF Icon"
                                                />
                                                <Typography
                                                    variant="body1"
                                                    sx={{ textAlign: 'center', fontWeight: '500' }}
                                                >
                                                    PDF
                                                </Typography>
                                            </div>
                                        )}
                                        {enableXLSX && (
                                            <div
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => handlePDFModalOpen('XLSX')}
                                            >
                                                <img
                                                    src={Xls}
                                                    alt="Xls Icon"
                                                />
                                                <Typography
                                                    variant="body1"
                                                    sx={{ textAlign: 'center', fontWeight: '500' }}
                                                >
                                                    XLSX
                                                </Typography>
                                            </div>
                                        )}
                                    </div>
                                </>
                            )}
                        </Box>
                    </Modal>
                </Box>
            </TableRow>
        </TableFooter>
    );
};

export default DataGridFooter;
