let page_caption = "Family Management System";
let form_caption = "Family Form";
let update_form_caption = "Edit Family Form";
let save_button_caption = "Save Child Details";
let update_button_caption = "Update Child Details";
let add_button_caption = "Add Member";
let edit_button_caption = "Edit";
let delete_button_caption = "Delete";
function open_modal_view(id) {
    $.ajax({
        url: `get_ajax_data.php?action=view_single&id=${id}`,
        method: 'GET',
        contentType: false,
        processData: false,
        success: function (res) {
            json_response = JSON.parse(res);
            if (json_response.status === "success") {
                json_data = json_response.data;
                $("#father").val(json_data.father);
                $("#mother").val(json_data.mother);
                //$("#email").val(json_data.email);
                /*
                $('input[name="gender"][value="' + json_data.gender + '"]').prop('checked', true);
                let hobbies = json_data.hobbies.split(", ");
                $('input[name="hobby[]"]').each(function () {
                    if (hobbies.includes($(this).val())) {
                        $(this).prop('checked', true);
                    }
                });
                */
                $("#previous_image").text(json_data.image);
                $('#saveBtn').text(update_button_caption);
                $(".modal-title").text(update_form_caption)
                $("#id").val(json_data.id);
                $('#mymodal').modal('show');
            }
        }
    })
}
function open_delete_view(id) {
    if (confirm("Are you sure you want to delete this record?")) {
        $.ajax({
            url: `get_ajax_data.php?action=delete&id=${id}`,
            method: 'GET',
            contentType: false,
            processData: false,
            success: function (res) {
                json_response = JSON.parse(res);
                if (json_response.status === "success") {
                    alert(json_response.message);
                    get_table_view();
                } else {
                    alert(json_response.message);
                }
            }
        })
    }
}
function Pagination(totalRecords, limit, currentPage = 1) {
    let totalPages = Math.ceil(totalRecords / limit);
    let html = '';

    if (totalPages <= 1) {
        $('#pagination').html('');
        return;
    }
    html += `
    <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
        <a class="page-link" href="#" data-page="${currentPage - 1}" aria-label="Previous">
            <span aria-hidden="true">&laquo;</span>
        </a>
    </li>`;
    for (let i = 1; i <= totalPages; i++) {
        html += `
        <li class="page-item ${i === currentPage ? 'active' : ''}">
            <a class="page-link" href="#" data-page="${i}">${i}</a>
        </li>`;
    }
    html += `
    <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
        <a class="page-link" href="#" data-page="${currentPage + 1}" aria-label="Next">
            <span aria-hidden="true">&raquo;</span>
        </a>
    </li>`;
    $('#pagination').html(html);
}

$(document).on('click', '#pagination .page-link', function (e) {
    e.preventDefault();
    let page = $(this).data('page');
    if (!page || $(this).parent().hasClass('disabled')) return;
    get_table_view(limit = 10, page);
});
function get_table_view(limit = 10, page = 1) {
    showLoader();
    $.ajax({
        url: `get_ajax_data.php?action=view&limit=${limit}&page=${page}`,
        method: 'GET',
        contentType: false,
        processData: false,
        success: function (res) {
            json_response = JSON.parse(res);
            if (json_response.status === "success") {
                hideLoader();
                json_data = json_response.data;
                console.log(json_data);
                Pagination(json_response.total, limit, page);
                $html_str = "";
                json_data.forEach(function (obj, index) {
                    $html_str += `<tr>`;
                    $html_str += `<td>${index + 1}</td>`;
                    $html_str += `<td>${obj.father}</td>`;
                    $html_str += `<td>${obj.mother}</td>`;
                    $html_str += `<td>${obj.children}</td>`;
                    $html_str += `<td>${obj.images}</td>`;
                    $html_str += `<td>
                        <button type="button" class="btn btn-sm btn-outline-info" name="edit[]" onclick='open_modal_view(${obj.id})'>${edit_button_caption}</button>
                        <button type="button" class="btn btn-sm btn-outline-danger" name="delete[]" onclick='open_delete_view(${obj.id})'>${delete_button_caption}</button>
                        </td>`;
                    $html_str += `</tr>`;
                });
                if ($html_str != "") {
                    $("#mybody").html($html_str);
                } else {
                    $html_str = "<tr><td colspan='12' class='text-danger text-center'>No Data Found</td></tr>";
                    $("#mybody").html($html_str);
                }
            }
        }
    })
}
function showLoader() {
    $('#pageLoader').fadeIn(100);
}
function hideLoader() {
    $('#pageLoader').fadeOut(100);
}
$(function () {
    console.log("jQuery is working");
    document.title = page_caption;
    $("#page_title").text(page_caption);
    $(".modal-title").text(form_caption);
    $("#add_customer").text(add_button_caption);
    get_table_view();
    $('#mymodal').on('hidden.bs.modal', function () {
        const form = $(this).find('form')[0];
        form.reset();
        $('#previous_image').text('');
        $('#saveBtn').text(save_button_caption);
        $('#id').val('');
        $(".modal-title").text(form_caption)
        $('.error').removeClass('error');
        $('.error-label').remove();
    });
    $("#userForm").validate({
        rules: {
            father: { required: true, minlength: 2, maxlength: 50 },
            mother: { required: true, minlength: 2, maxlength: 50 },
            child: { required: true, minlength: 2, maxlength: 50 },
            image: { required: true, extension: "jpg|jpeg|png|gif" },
        },
        messages: {
            father: {
                required: "Please enter Father name",
                minlength: "Father Name must be at least 2 characters long",
                maxlength: "Father Name must not exceed 50 characters"
            },
            mother: {
                required: "Please enter mother name",
                minlength: "Mother Name must be at least 2 characters long",
                maxlength: "Mother Name must not exceed 50 characters"
            },
            child: {
                required: "Please enter child name",
                minlength: "Child Name must be at least 2 characters long",
                maxlength: "Child Name must not exceed 50 characters"
            },
            image: {
                required: "Please upload an image",
                extension: "Only image files with extensions jpg, jpeg, png, gif are allowed"
            }
        },
        highlight: function (element) {
            $(element).addClass("error");
        },
        unhighlight: function (element) {
            $(element).removeClass("error");
        },
        submitHandler: function (form) {
            showLoader();
            var formData = new FormData(form);
            let update_id = $("#id").val();
            if (update_id == "") {
                formData.append('action', 'insert');
            } else {
                formData.append('action', 'update');
            }
            $.ajax({
                url: 'get_ajax_data.php',
                type: 'POST',
                data: formData,
                contentType: false,
                processData: false,
                success: function (res) {
                    hideLoader();
                    json_response = JSON.parse(res);
                    if (json_response.status === "success") {
                        alert(json_response.message);
                        get_table_view();
                        $("#previous_image").text('');
                        form.reset();
                        $('#mymodal').modal('hide');
                    } else if (json_response.status === "failed") {
                        alert(json_response.message);
                    } else {
                        console.log(json_response.errors)
                    }
                },
                error: function () {
                    alert("Error submitting form!");
                }
            });
        }
    });
});
