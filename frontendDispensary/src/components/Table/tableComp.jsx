import React from 'react'
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#255674',
    color: theme.palette.common.white,
    fontSize: 20
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 18,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));


const TableComp = (props) => {
  return (
    <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
            <TableHead>
                <TableRow>
                    {
                    /* <TableRow>
                            <StyledTableCell>Dessert (100g serving)<StyledTableCell>
                        </TableRow> 
                    */
                    }
                    {
                    props.header.map((item, index) => {
                        return (<StyledTableCell key={index}>{item}</StyledTableCell>);
                    })
                    }
                </TableRow>
            </TableHead>
            
            <TableBody>
                {
                /* {rows.map((row) => (
                        <StyledTableRow key={row.name}>
                            <StyledTableCell component="th" scope="row">{row.name}</StyledTableCell>
                            <StyledTableCell align="right">{row.calories}</StyledTableCell>
                            <StyledTableCell align="right">{row.fat}</StyledTableCell>
                            <StyledTableCell align="right">{row.carbs}</StyledTableCell>
                            <StyledTableCell align="right">{row.protein}</StyledTableCell>
                        </StyledTableRow>
                    ))} 
                */
                }
                {
                    props.data.map((item,index)=>{
                        return (
                            <StyledTableRow key={index}> {/* through this line we create a new table row for each item */}
                                {
                                    //Loops through each key in the object (item).
                                    //For example, if item is { Name: "Suraj", Age: 21 }, it loops through "Name" and "Age". */}
                                    Object.keys(item).map((itm,ind)=>{ 
                                        return(
                                            // Creates one table cell for each key’s value.
                                            // So it will show: Suraj in one cell, and 21 in the next.
                                            <StyledTableCell key={ind}>{item[itm]}</StyledTableCell>
                                        );
                                    })
                                }
                            </StyledTableRow>
                        );
                    })
                }

                {
                  props.data.length === 0 ? <StyledTableRow><StyledTableCell colSpan={props.header.length}>No Any Data Yet</StyledTableCell></StyledTableRow> : null
                }
            </TableBody>
        </Table>
    </TableContainer>
  )
}

export default TableComp