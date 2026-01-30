namespace com.industrial.rnd;

using { cuid, managed } from '@sap/cds/common';

entity MaterialSpecs : cuid, managed {
    projectCode : String(20);
    material    : String(50);
    description : LargeString;
    analysis    : AIAnalysis; 
    status      : Status default 'DRAFT';
}

type AIAnalysis {
    summary      : LargeString;
    riskScore    : Integer;
    category     : String(50);
    suggestions  : LargeString;
}

type Status : String enum {
    DRAFT; PROCESSING; COMPLETED; FAILED;
}