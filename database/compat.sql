-- BDEN upgrade: blood group compatibility and smarter donor matching
SET DEFINE OFF

CREATE TABLE blood_compatibility (
  donor_group     VARCHAR2(3) NOT NULL,
  recipient_group VARCHAR2(3) NOT NULL,
  CONSTRAINT pk_blood_compat PRIMARY KEY (donor_group, recipient_group)
);

INSERT ALL
  INTO blood_compatibility VALUES ('O-','O-') INTO blood_compatibility VALUES ('O-','O+')
  INTO blood_compatibility VALUES ('O-','A-') INTO blood_compatibility VALUES ('O-','A+')
  INTO blood_compatibility VALUES ('O-','B-') INTO blood_compatibility VALUES ('O-','B+')
  INTO blood_compatibility VALUES ('O-','AB-') INTO blood_compatibility VALUES ('O-','AB+')
  INTO blood_compatibility VALUES ('O+','O+') INTO blood_compatibility VALUES ('O+','A+')
  INTO blood_compatibility VALUES ('O+','B+') INTO blood_compatibility VALUES ('O+','AB+')
  INTO blood_compatibility VALUES ('A-','A-') INTO blood_compatibility VALUES ('A-','A+')
  INTO blood_compatibility VALUES ('A-','AB-') INTO blood_compatibility VALUES ('A-','AB+')
  INTO blood_compatibility VALUES ('A+','A+') INTO blood_compatibility VALUES ('A+','AB+')
  INTO blood_compatibility VALUES ('B-','B-') INTO blood_compatibility VALUES ('B-','B+')
  INTO blood_compatibility VALUES ('B-','AB-') INTO blood_compatibility VALUES ('B-','AB+')
  INTO blood_compatibility VALUES ('B+','B+') INTO blood_compatibility VALUES ('B+','AB+')
  INTO blood_compatibility VALUES ('AB-','AB-') INTO blood_compatibility VALUES ('AB-','AB+')
  INTO blood_compatibility VALUES ('AB+','AB+')
SELECT * FROM dual;

CREATE OR REPLACE PROCEDURE sp_match_donors(
  p_request_id NUMBER,
  p_result OUT SYS_REFCURSOR
) IS
  v_bg   VARCHAR2(3);
  v_city VARCHAR2(60);
BEGIN
  SELECT blood_group, city INTO v_bg, v_city
  FROM blood_requests WHERE request_id = p_request_id;

  OPEN p_result FOR
    SELECT v.donor_id, v.full_name, v.phone, v.city, v.blood_group
    FROM v_available_donors v
    JOIN blood_compatibility c
      ON c.donor_group = v.blood_group AND c.recipient_group = v_bg
    WHERE UPPER(v.city) = UPPER(v_city)
    ORDER BY CASE WHEN v.blood_group = v_bg THEN 0 ELSE 1 END,
             v.last_donation_date NULLS FIRST;
END;
/

COMMIT;
SELECT COUNT(*) AS compatibility_rows FROM blood_compatibility;
SELECT object_name, status FROM user_objects WHERE object_name = 'SP_MATCH_DONORS';
EXIT
